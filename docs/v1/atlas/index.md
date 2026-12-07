# Atlas

Atlas is a directory you deploy for one project. Other contracts keep its id and ask it, by name, which contract to call right now. One guardian account can move a name, hand the directory to a new guardian, or change how long that handoff waits.

**Status:** testnet · not audited. You deploy the directory yourself.

```mermaid
flowchart LR
  You[Your contract] -->|resolve| Atlas
  Atlas --> Named[Named contract]
  Guardian -->|set_service| Atlas
```

## How it works

A name points at one contract. Anyone can read it with `resolve`. Only the guardian can point a name at a different contract. A consumer stores the directory id in its own build and calls `resolve` when it needs the current contract, so a later move of a name is picked up without redeploying the consumer.

The guardian is either a key or a contract. Changing the guardian, or changing the wait before a change applies, goes through a timelock. The incoming guardian must also accept before it takes the slot. If a name change should wait too, install a warden contract as the guardian. [Knot's warden](/v1/knot/warden) is one.

Atlas has a native Dusk version and a DuskEVM version (`EvmAtlas`, with `EvmWarden`). They are separate deployments with separate ids, guardians and names.

## Rules in Atlas 1.0.0

- `init_guardian` only schedules the first guardian. That guardian must call `accept_guardian` before it holds the slot. Until someone accepts, the deploy owner can call `init_guardian` again.
- A key guardian must pass `is_valid`.
- `set_service` with the all-zero id removes the name, and `resolve` then returns `None`.
- A name is 1 to 64 bytes, using only `a-z`, `0-9`, `.`, `_`, `:` and `-`. Upper case is refused.
- A second `accept_guardian` panics.

The EVM contracts follow the same rules in their source: `initGuardian` schedules and `acceptGuardian` takes the slot, a locator of `{0,0}` removes a name, and names use the same characters.

## Using it from your contract

Put the directory id into your contract at build time. At runtime, call `resolve(name)` and use the contract it returns. If it returns `None`, abort. Do not fall back to an old id.

Before you pin an id, read `guardian`, `timelock_blocks` and `pending` on it, so you know who controls it and whether a handoff is already queued.

## Versions

These pages describe Atlas 1.0.0: `nocturne-atlas` 1.0.0 and the EVM contracts at 1.0.0. Atlas is per project: you deploy your own (see [Deploy and bootstrap](https://github.com/Nocturne-Standards/atlas/blob/main/docs/deploy.md)), or you use the id that the project you integrate with publishes.

`nocturne-atlas-encoding` and `nocturne-atlas-event-decoder` are on crates.io.

## Go deeper

The repository docs keep the full call table, limits and version table:

- [Deploy and bootstrap](https://github.com/Nocturne-Standards/atlas/blob/main/docs/deploy.md)
- [Versions](https://github.com/Nocturne-Standards/atlas/blob/main/docs/versioning.md)
- [Security model](https://github.com/Nocturne-Standards/atlas/blob/main/docs/security-model.md)
- [For consumers](https://github.com/Nocturne-Standards/atlas/blob/main/docs/consumers.md)
- [DuskEVM contracts](https://github.com/Nocturne-Standards/atlas/blob/main/evm/README.md)

See also [Deployments](/v1/deployments/).
