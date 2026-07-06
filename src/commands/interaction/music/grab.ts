/**
 * Project: Nexa Music v3
 * Author: KoDdy, Razi (Infinity)
 *
 * This project is open-source and free to use, modify, and distribute.
 * If you encounter any issues, errors, or have questions,
 * please contact us through the official support server:
 * https://discord.gg/fbu64BmPFD
 */

import { getPlayer } from "@/utils/commands";
import { panelReply, panelMessage, formatDuration, requesterName } from "@/utils/discord";
import type { SlashCommand } from "@/types";

const command: SlashCommand = {
  name: "grab",
  description: "Save the currently playing track to your DMs.",
  inVoice: true,
  sameVoice: true,
  player: true,
  current: true,

  async run(client, interaction) {
    const player = getPlayer(client, interaction.guildId)!;
    const track = player.current!;

    try {
      await interaction.user.send(panelMessage({
        panel: {
          eyebrow: "Nexa Music",
          title: "Track saved",
          imageUrl: track.info.thumbnail,
          lines: [
            `[${track.info.title}](${track.info.uri})`,
            `Artist: ${track.info.author}`,
            `Duration: ${formatDuration(track.info.length)}`,
            `Requested by: ${requesterName(track)}`,
            `Server: ${interaction.guild?.name ?? "Unknown"}`,
          ],
        },
      }));

      await interaction.reply(panelReply({
        ephemeral: true,
        panel: {
          eyebrow: "Playback",
          title: "Track saved",
          description: "Check your DMs for the track details.",
        },
      }));
    } catch {
      await interaction.reply(panelReply({
        ephemeral: true,
        panel: {
          eyebrow: "Playback",
          title: "Could not send DM",
          description: "I could not send you a DM. Please make sure your DMs are open.",
        },
      }));
    }
  },
};

export default command;
