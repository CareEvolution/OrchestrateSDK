# Orchestrate SDK Contribution Guide

The Orchestrate SDK is a TypeScript, Python, and C# library for interacting with the Orchestrate API at <https://api.careevolutionapi.com>. Releases are tagged and generated from `main`. Development should be forked from `main` and a PR created to merge back into it.

## Installation

For TypeScript, navigate to the `./typescript` directory and install dependencies with `npm i`.
For Python, navigate to the `./python` directory and install dependencies with `poetry install`.
For C#, navigate to the `./dotnet` directory and restore dependencies with `dotnet restore`.

## Tests

TypeScript tests can be run and watched with `npm run test:watch`. Python tests can be run with `poetry run pytest`. C# tests can be run with `dotnet test`.

To run the live Identity tests locally, copy `.env.example` to `.env` at the repository root. Set `ORCHESTRATE_API_KEY` and `ORCHESTRATE_IDENTITY_API_KEY` to the same key for your test consumer. The consumer needs access to the Identity test deployment. The record tests create synthetic records in the tenant selected by that key. The `validateMatch` tests use the separate Identity Lite URL in `ORCHESTRATE_TEST_STATELESS_IDENTITY_URL`. Leave `ORCHESTRATE_IDENTITY_METRICS_KEY` unset for the shared deployment because the v1 monitoring endpoints report deployment-wide totals.

In GitHub Actions, run the **Test** workflow with `suite=e2e` to exercise TypeScript, Python, and C# against the shared test tenant. The workflow uses the repository's existing `ORCHESTRATE_API_KEY`. Locally, the corresponding commands are `npm run test:e2e`, `poetry run pytest -m e2e`, and `dotnet test` from the respective language directories.

To run Local Hashing Service tests, docker must be installed and running. Tests against the Identity API do not use data directly from the Local Hashing Service, so any valid hash key can be used to start the container. See the [Orchestrate Docs](https://orchestrate.docs.careevolution.com/identity/local_hash/hosting.html) for information on starting the container.
