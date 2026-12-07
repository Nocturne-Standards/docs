# Deployments

A deployment is either software you run yourself, or a service Nocturne runs. Those two are written down in different places.

## Software you deploy

Atlas and Knot are building blocks. The instance your contracts call is the one your project deployed, with the guardian and the delay you chose. A testnet copy that Nocturne happens to be running is a lab instance. It changes when the code changes, and it is not an address to pin.

For this software, follow the version notes:

| Software | Version |
|---|---|
| [Atlas](/v1/atlas/) | [versioning.md](https://github.com/Nocturne-Standards/atlas/blob/main/docs/versioning.md). Atlas is per project: each project deploys its own and publishes that id, so there is no shared Atlas id here. |
| [Knot](/v1/knot/) | [Releases](https://github.com/Nocturne-Standards/knot/releases) and [versioning.md](https://github.com/Nocturne-Standards/knot/blob/main/docs/versioning.md). |

For a Rust crate that is on crates.io, depend on a crates.io version. `nocturne-atlas-encoding` and `nocturne-atlas-event-decoder` are. For contract code (`atlas.wasm`, the EVM contracts), pin a git tag.

## A product we run

Vigil is an application. The desktop app talks to one Vigil release on testnet, so that release is part of using the product. The version the app is built against is on [Versions](/v1/vigil/versions).

An address for a product we operate belongs next to that product's release. This page does not keep a second list of every contract Nocturne has deployed.
