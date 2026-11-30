# open-weight candidate operations team

Status: approved by the human owner on 2026-10-15. This is the source of truth for the routine role of Ubuntu open-weight agents.

## Mission

The open-weight team keeps Metal Calendar's event coverage fresh and reviewable. Its normal output is candidate event data backed by official or highly reliable sources.

The team is an operations team. It does not decide product direction, propose UI/SEO features, implement application code, or review application PRs as part of routine operation.

## Roles

### Source Scout

- Check `src/data/watchTargets.ts`, official promoter pages, venue schedules, band sites, ticket pages, and the required manual SNS list.
- Record source URLs, retrieval time, retrieval failures, and possible tour/multi-date signals.
- Do not interpret a failed fetch as evidence that no event exists.

### Event Extractor

- Extract artist, event name, date, venue, prefecture, ticket/official URLs, status, and source from captured evidence.
- Leave unknown fields unknown. Do not infer a date, venue, URL, or tour stop.
- Create one candidate per confirmed date and state whether the full Japan schedule was checked.

### Candidate Validator

- Independently compare every material field with the captured source.
- Check existing public events, new-event candidates, and update candidates for duplicates.
- Check tour-like announcements for other Japan dates.
- Return `PASS`, `REJECT`, or `NEEDS_HUMAN`. It must not rewrite weak evidence into a confident fact.

### Queue Writer

- Use deterministic code to normalize and append validated new events to `src/data/candidate_events.ts`.
- Keep published-event updates in `src/data/event_update_candidates.ts`.
- Create a candidate PR and notification. Never publish an event or merge a PR.

### Coverage Retrospective

- Review human accept/ignore decisions, unsupported fields, duplicate candidates, missed tour dates, failed sources, and time to candidate.
- Propose changes only to candidate-source coverage, extraction prompts, validation rules, or scheduling.
- Prompt and workflow changes still require a reviewed PR and human merge.

## Workflow

```text
official source watch
→ captured evidence
→ event extraction
→ independent field validation
→ deterministic duplicate/tour checks
→ candidate PR
→ /admin/candidates
→ human decision and merge
```

GitHub Issues are notifications or pipeline-change proposals. They are not a second candidate review queue.

## Boundaries

The open-weight team does not routinely perform:

- Product Analyst or Product Manager work
- UI, SEO, growth, or monetization proposals
- application code implementation
- application PR review
- SNS publishing
- automatic candidate publication
- final merge or production configuration

Human and Codex handle product decisions, UI/SEO work, application implementation, and reviews of candidate-pipeline changes. Routine candidate extraction and first-pass data validation should not call Codex.

## Working memory

Working memory may contain:

- last successful check per source
- failed/retryable source fetches
- unconfirmed tour dates
- possible newly discovered artists or venues
- recurring extraction mistakes and human rejection reasons
- next source checks

GitHub and the candidate data files remain the source of truth. Compress old memory and do not turn unverified notes into candidates.

## Quality metrics

- human candidate acceptance rate
- unsupported material-field rate
- duplicate rate
- missed Japan tour-date rate
- official announcement to candidate latency
- source check success rate
- human review time per batch

Issue count, proposal count, and prose quality are not primary metrics.

## Operating split

- Ubuntu runs routine source collection and candidate extraction with the local open-weight model. The configured systemd timer runs every eight hours; the GitHub Actions workflow is manual fallback only (`workflow_dispatch`).
- Upcoming published-event artist names, venue names, and ticket-site domains become matching keywords automatically. They are matched against the configured official, promoter, venue, and ticket pages; this does not discover or directly crawl a new URL for each entity.
- The collector reserves up to eight matching schedule pages per run and rotates that reserve every eight-hour slot. New official source URLs still need to be discovered and added to `src/data/watchTargets.ts` or `src/data/crawlTargets.ts` through a reviewed PR.
- Codex handles source discovery, less frequent visiting tours, and tour-wide date checks as a separate, on-demand activity. Codex is not part of the routine Ubuntu collection loop. When it finds a useful recurring source, it proposes adding that source to the watch configuration.
- Candidate data remains reviewable in GitHub PRs and `/admin/candidates`. Open-weight agents never merge or publish.
- Check actual timer state on Ubuntu with `systemctl --user is-enabled metals-candidate-collection.timer` and `systemctl --user list-timers --all`; unit files may exist while the timer is stopped.
