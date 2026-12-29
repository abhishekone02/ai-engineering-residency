
# Git Development Workflow

This document describes the version control workflow used in this repository.

## Branching Strategy

- `main` contains the primary project code.
- Feature branches are used to develop and document changes independently.

## Development Process

1. Update the local main branch.
2. Create a feature branch for the task.
3. Make focused changes to project files.
4. Stage and commit changes with descriptive commit messages.
5. Push the feature branch to GitHub.
6. Open a Pull Request targeting `main`.
7. Review the changes and merge the Pull Request.

## Common Git Commands

```bash
git switch main
git pull origin main
git switch -c feature/branch-name
git add .
git commit -m "Describe the change"
git push -u origin feature/branch-name
```

## Purpose

This workflow keeps changes organized, maintains a traceable development history, and supports review before changes are merged into the main branch.
