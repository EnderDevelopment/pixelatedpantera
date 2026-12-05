import { system, world } from "@minecraft/server";

const state = new Map();
const telemetry = [
  "REC  A-07  //  SIGNAL STABLE",
  "REC  A-07  //  TRACKING",
  "REC  A-07  //  NO CARRIER",
  "REC  A-07  //  AUDIO LOW",
  "REC  A-07  //  FRAME DROP"
];

function getState(player) {
  let current = state.get(player.id);
  if (!current) {
    current = { tick: 0, pulse: 0 };
    state.set(player.id, current);
  }
  return current;
}

function applyAtmosphere(player, current) {
  const dimension = player.dimension;
  const location = player.location;
  dimension.runCommand(`effect "${player.name}" darkness 4 0 true`);
  dimension.runCommand(`effect "${player.name}" nausea 4 0 true`);
  dimension.runCommand(`fog @s push analogvhs:archive_fog vhs_archive`);
  player.onScreenDisplay.setActionBar(`§7[ §f${telemetry[current.pulse]} §7]`);
  if (current.tick % 80 === 0) {
    dimension.runCommand(`particle minecraft:basic_smoke_particle ${location.x.toFixed(2)} ${location.y.toFixed(2)} ${location.z.toFixed(2)}`);
  }
}

system.runInterval(() => {
  for (const player of world.getAllPlayers()) {
    const current = getState(player);
    current.tick += 1;
    if (current.tick % 20 === 0) {
      current.pulse = (current.pulse + 1) % telemetry.length;
    }
    applyAtmosphere(player, current);
  }
}, 20);

world.afterEvents.playerLeave.subscribe((event) => {
  state.delete(event.playerId);
});
