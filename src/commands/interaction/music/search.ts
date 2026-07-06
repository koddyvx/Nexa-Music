/**
 * Project: Nexa Music v3
 * Author: KoDdy, Razi (Infinity)
 *
 * This project is open-source and free to use, modify, and distribute.
 * If you encounter any issues, errors, or have questions,
 * please contact us through the official support server:
 * https://discord.gg/fbu64BmPFD
 */

import { ActionRowBuilder, ApplicationCommandOptionType, ButtonBuilder, ButtonStyle, type GuildMember } from "discord.js";
import { ensurePlayerConnection } from "@/utils/commands";
import { panelEdit, panelReply, truncate, formatDuration } from "@/utils/discord";
import type { ExtendedTrack, SlashCommand } from "@/types";

const command: SlashCommand = {
  name: "search",
  description: "Search for tracks and pick one to play.",
  inVoice: true,
  options: [{ name: "query", description: "A search term or URL", type: ApplicationCommandOptionType.String, required: true }],

  async run(client, interaction) {
    if (!interaction.inGuild()) {
      await interaction.reply(panelReply({ ephemeral: true, panel: { eyebrow: "Voice required", title: "Server only", description: "This command can only be used in a server." } }));
      return;
    }

    const query = interaction.options.getString("query", true);
    const member = interaction.member as GuildMember;
    const voiceChannel = member.voice.channel;

    if (!voiceChannel) {
      await interaction.reply(panelReply({ ephemeral: true, panel: { eyebrow: "Voice required", title: "Join a voice channel", description: "You must join a voice channel before searching." } }));
      return;
    }

    await interaction.deferReply();

    const resolve = await client.riffy.resolve({ query, requester: member });
    const tracks = resolve.tracks as ExtendedTrack[];

    if (tracks.length === 0) {
      await interaction.editReply(panelEdit({ panel: { eyebrow: "Search", title: "No results", description: "No tracks matched your search." } }));
      return;
    }

    const results = tracks.slice(0, 5);
    const lines = results.map((track, index) =>
      `${index + 1}. [${truncate(track.info.title || "Unknown", 50)}](${track.info.uri}) - ${truncate(track.info.author || "Unknown", 30)} (${formatDuration(track.info.length)})`
    );

    const buttons = new ActionRowBuilder<ButtonBuilder>().addComponents(
      results.map((_, index) =>
        new ButtonBuilder()
          .setCustomId(`search_${index}`)
          .setLabel(`${index + 1}`)
          .setStyle(ButtonStyle.Secondary)
      )
    );

    await interaction.editReply(panelEdit({
      panel: {
        eyebrow: "Search",
        title: "Search results",
        description: `Query: ${query}`,
        lines,
      },
      components: [buttons],
    }));

    const response = await interaction.fetchReply();
    const collector = response.createMessageComponentCollector({ time: 30_000 });

    collector.on("collect", async (buttonInteraction) => {
      if (buttonInteraction.user.id !== interaction.user.id) {
        await buttonInteraction.reply(panelReply({
          ephemeral: true,
          panel: { eyebrow: "Restricted", title: "Not for you", description: "Only the person who searched can select a track." },
        }));
        return;
      }

      const indexStr = buttonInteraction.customId.replace("search_", "");
      const index = parseInt(indexStr, 10);
      const track = results[index];

      if (!track) {
        await buttonInteraction.reply(panelReply({ ephemeral: true, panel: { eyebrow: "Error", title: "Invalid selection", description: "That track is no longer available." } }));
        return;
      }

      await buttonInteraction.deferUpdate();

      const player = await ensurePlayerConnection(client, interaction.guildId, voiceChannel.id, interaction.channelId);
      track.info.requester = member;
      player.queue.add(track);

      if (player.queue.length > 0 && !player.playing && !player.paused) {
        try {
          await player.play();
        } catch {
          // trackStart event handles the notification
        }
      }

      await interaction.editReply(panelEdit({
        panel: {
          eyebrow: "Queue",
          title: "Track added",
          imageUrl: track.info.thumbnail,
          lines: [`[${truncate(track.info.title || "Unknown", 50)}](${track.info.uri})`, `Artist: ${truncate(track.info.author || "Unknown", 30)}`, `Position: ${player.queue.size}`],
        },
      }));

      collector.stop("selected");
    });

    collector.on("end", async (_, reason) => {
      if (reason !== "selected") {
        await response.edit(panelEdit({
          panel: {
            eyebrow: "Search",
            title: "Selection expired",
            description: "No track was selected. Run the command again to search.",
          },
        })).catch(() => undefined);
      }
    });
  },
};

export default command;
