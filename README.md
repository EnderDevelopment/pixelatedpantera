# Analog VHS Atmosphere (Minecraft Bedrock Add-on)

Analog VHS Atmosphere is an original analog-horror presentation add-on for Minecraft Bedrock Edition that recreates a vintage surveillance-recording mood using supported behavior and resource pack systems. It combines a timed camera-wobble effect, exposure-darkening, dense muted archival fog, smoke interference particles, and an action-bar recorder telemetry overlay to give every player the feeling of being watched through an old tape camera. The add-on consists of a behavior pack (`AnalogVHS_BP`) driven by the Minecraft Script API and a resource pack (`AnalogVHS_RP`) that supplies the archival fog settings.

## Install

1. Build or package the project so you have a `.mcaddon` file containing both packs.
2. Open the `.mcaddon` file on a device with Minecraft Bedrock Edition installed; both packs are imported automatically.
3. Create or edit a world, then activate both the **Analog VHS Atmosphere** behavior pack and the **Analog VHS Atmosphere Visuals** resource pack.
4. Enable experiments only if your Minecraft version requires them for Script API support.

## Use

1. Enter the world. The atmosphere starts automatically for every online player — no commands needed.
2. The behavior pack script runs on a repeating interval and continuously applies the darkness and nausea camera effects, pushes the `analogvhs:archive_fog` fog, and displays rotating recorder telemetry lines (such as "REC A-07 // TRACKING") in the action bar.
3. Every 80 ticks, a smoke particle spawns at the player's position as analog interference.
4. Remove the behavior pack (or leave the world) to stop the effects; player state is cleaned up automatically when a player leaves.

## Limitation

Bedrock add-ons do not expose a supported full-screen post-processing shader or barrel-distortion hook. This pack therefore uses the nausea effect as subtle lens movement, dense fog for distance compression, and an action-bar overlay instead of a true fisheye warp or scanline texture. It cannot produce a mathematically exact fisheye distortion without manually authored client-side assets.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/6f90892f-d2d5-4c4b-b5eb-7e7b7a62daac?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=6f90892f-d2d5-4c4b-b5eb-7e7b7a62daac
