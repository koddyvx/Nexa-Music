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

const PRESETS: Record<string, number> = {
  off: 0,
  low: 50,
  medium: 100,
  high: 150,
  max: 200,
};

const command: SlashCommand = {
  name: "bassboost",
  description: "Toggle bass boost effect on playback.",
  inVoice: true,
  sameVoice: true,
  player: true,
  options: [
    {
      name: "preset",
      description: "Bass boost level",
      type: ApplicationCommandOptionType.String,
      required: true,
      choices: [
        { name: "Off", value: "off" },
        { name: "Low", value: "low" },
        { name: "Medium", value: "medium" },
        { name: "High", value: "high" },
        { name: "Max", value: "max" },
      ],
    },
  ],

  async run(client, interaction) {
    const player = getPlayer(client, interaction.guildId)!;
    const preset = interaction.options.getString("preset", true);
    const volume = PRESETS[preset] ?? 0;

    try {
      await player.setVolume(volume);
    } catch {
      // some players may not support setVolume during init
    }

    await interaction.reply(panelReply({
      panel: {
        eyebrow: "Effects",
        title: "Bass Boost",
        description: `Bass boost set to **${preset}** (${volume}% volume).`,
      },
    }));
  },
};

export default command;
