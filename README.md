# right-model

A Claude Code mod that picks the right model and effort level for each request: Haiku for a quick question, Opus for real work.

The interface follows your computer's language: French on a French system, English everywhere else. You can write your requests in any language.

## What it does

- **Model**: chosen on the first request of a conversation. After that it can go up but never down, because switching models makes Claude reread the whole conversation. The model you picked in Claude's selector stays the ceiling, unless your request asks for a specific one.
- **Effort**: adjusted on every request.
- **Subagents**: each one gets its own setting, and Claude is encouraged to split large jobs.
- **Bar above the prompt**: shows the current model and effort. Click the dot to turn automatic selection on or off.
- **Lighter / Stronger**: correct the choice. The mod learns from your last 12 corrections.
- **✦ Improve**: rewrites your draft into a clearer, more complete request, in the language you wrote it in. Nothing is ever sent for you, and **Undo** brings your text back.

## Install

At the prompt of a Claude Code session in a terminal:

```
/plugin install right-model --marketplace Smery55/right-model
```

From a regular shell:

```
claude plugin install right-model --marketplace Smery55/right-model
```

In the desktop app: click **+** next to the prompt box, then **Plugins**, **Add marketplace** with `Smery55/right-model`, then **Add plugin**.

Then start a new conversation. Tested on Windows with Claude Code 2.1.319 and 2.1.345.

## Turn it off or remove it

- For the current conversation: `/right-model`, or click the dot.
- For good: `claude plugin uninstall right-model`

## Good to know

- Each request, and each subagent it configures, triggers a short call to Haiku to classify it. **Improve** calls Opus. These calls count toward your usage.
- **Improve** sends Claude your draft, the end of the conversation and the project's memory index (`MEMORY.md`), if there is one.
- A log stays on your computer, in `~/.claude/right-model/journal/`: model, effort, duration and tokens, never the text of your requests.
- Corrections keep the beginning of the corrected requests (300 characters), on your computer.

## Customize

The `REGLAGES` table at the top of `hooks/register.tsx` sets the model and effort for each kind of request. The code comments and the classifier's instructions are in French.

Run the tests with `claude plugin test .`

## License

MIT
