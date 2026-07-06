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
import { formatDuration, panelReply, formatTrackDuration } from "@/utils/discord";
import type { SlashCommand } from "@/types";

const command: SlashCommand = {
  name: "queue",
  description: "Show the active queue and the next tracks.",
  inVoice: true,
  sameVoice: true,
  player: true,
  current: true,

  async run(client, interaction) {
    const player = getPlayer(client, interaction.guildId)!;
    const currentTrack = player.current!;
    const pageSize = 10;
    const queue = player.queue.slice(0, pageSize);

    const lines: string[] = [
      `**Now playing:** [${currentTrack.info.title}](${currentTrack.info.uri})`,
      `Duration: ${formatTrackDuration(currentTrack)} | Requested by: ${currentTrack.info.requester?.user.username ?? "Unknown"}`,
    ];

    if (queue.length > 0) {
      lines.push("", "**Upcoming tracks:**");
      for (let i = 0; i < queue.length; i++) {
        const track = queue[i];
        lines.push(`${i + 1}. [${track.info.title}](${track.info.uri}) - ${track.info.author} (${formatDuration(track.info.length)})`);
      }
    } else {
      lines.push("", "No tracks waiting in the queue.");
    }

    const totalDuration = player.queue.reduce((sum, track) => sum + (track.info.length || 0), 0);

    lines.push(
      "",
      `Queue size: ${player.queue.length}`,
      `Total duration: ${formatDuration(totalDuration)}`,
      `Loop mode: ${player.loop}`,
    );

    if (player.queue.length > pageSize) {
      lines.push(`Showing ${pageSize} of ${player.queue.length} tracks`);
    }

    await interaction.reply(panelReply({
      panel: {
        eyebrow: "Queue",
        title: "Playback queue",
        imageUrl: currentTrack.info.thumbnail,
        lines,
      },
    }));
  },
};

export default command;
