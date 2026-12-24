# Gitleaks npm wrapper

Install the upstream Gitleaks CLI as a project dependency to scan your own repositories for exposed secrets.

## Getting started

```sh
pnpm add -D --allow-build=@b12k/gitleaks @b12k/gitleaks
```

The install script downloads the binary for your platform.

## Usage

```sh
pnpm exec gitleaks version
pnpm exec gitleaks git
```

See [upstream Gitleaks](https://github.com/gitleaks/gitleaks) for scanner configuration and reporting options.

## Reference

See the [project README](https://github.com/b12k/gitleaks#readme) for the complete usage and configuration reference.
