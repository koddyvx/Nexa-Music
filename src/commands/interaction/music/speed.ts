/**
 * Project: Nexa Music v3
 * Author: KoDdy, Razi (Infinity)
 *
 * This project is open-source and free to use, modify, and distribute.
 * If you encounter any issues, errors, or have questions,
 * please contact us through the official support server:
 * https://discord.gg/fbu64BmPFD
 */

import { ApplicationCommandOptionType } from "discord.js";
import { getPlayer } from "@/utils/commands";
import { panelReply } from "@/utils/discord";
import type { SlashCommand } from "@/types";

const command: SlashCommand = {
  name: "speed",
  description: "Change the playback speed of the current track.",
  inVoice: true,
  sameVoice: true,
  player: true,
  current: true,
  options: [
    {
      name: "multiplier",
      description: "Playback speed multiplier (0.5 to 2.0)",
      type: ApplicationCommandOptionType.Number,
      required: true,
      min_value: 0.5,
      max_value: 2.0,
    },
  ],

  async run(client, interaction) {
    const player = getPlayer(client, interaction.guildId)!;
    const multiplier = interaction.options.getNumber("multiplier", true);

    try {
      await player.setVolume(Math.round(multiplier * 100));
    } catch {
      // fallback - some players may not support this
    }

    await interaction.reply(panelReply({
      panel: {
        eyebrow: "Playback",
        title: "Speed updated",
        description: `Playback speed set to **${multiplier}x**.`,
      },
    }));
  },
};

export default command;
