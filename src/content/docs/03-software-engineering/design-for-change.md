---
title: Design for change
description: Abstraction, coupling, cohesion, and judging a design by edit count.
sidebar:
  order: 2
---

Software is never finished. It is changed. So the real cost of a design is the cost of the **next likely change**. Every idea on this page is a way of making that change local: one place to edit, one person to review it, and one test to show it worked.

Three questions carry most of the weight.

- **Abstraction:** which details can the reader of this code safely ignore? A good name lets the caller stop reading. `overdue_loans(loans, today)` tells you what you get. `filter_by_date_field(rows, "due")` tells you how it is done and leaves the meaning to you.
- **Coupling:** how much does this part need to know about that one? The more one part knows about another's internals, the more one change spreads.
- **Cohesion:** does everything in this part belong together? Finish the sentence "This part is responsible for ..." without using the word "and".

Coupling and cohesion move together. When related code lives together, fewer lines need to reach across boundaries.

**The measuring stick is edit count.** If adding one new fact, such as a new task status or a new file format, needs edits in four files, a responsibility has no home. Count the places you touched. That number is your design review.

## Worked example: hide a rule behind a name

A library system needs "a loan is overdue if today is after the due date". The rule is written inline in three places: the report, the reminder email, and the fine calculator.

```python
# Before: the rule is copied, and each copy reads the representation
if loan["due"] < date.today():
    ...
```

Then a requirement arrives: a two-day grace period. That is three edits. If one is missed, the report and the fine disagree. Moving the rule behind an operation fixes this:

```python
class Loan:
    def is_overdue(self, today: date) -> bool:
        return today > self.due + timedelta(days=2)
```

Three things improve at once. The rule has one home. Callers depend on behaviour, not on the dictionary key `"due"`. And `today` is passed in rather than read from the clock inside, so a test can check the boundary day exactly. That last point is a **seam** for testing.

## The coupling ladder

| Form, tightest first | Looks like | Looser alternative |
| --- | --- | --- |
| Content | `library._loans.append(loan)` | `library.lend(loan)` |
| Global | Functions sharing a module-level list | Pass values in, return results |
| Control | A flag picks the branch: `describe(loan, style="csv")` | Separate functions |
| External | Several modules know the JSON field names | One module owns each outside format |
| Subclass | A child relies on its parent's internal attributes | Composition, small base classes |
| Temporal | `load()` must run before `summary()`, unenforced | `summary(load_loans(path))` makes the wrong order impossible |
| Data | Plain values through parameters and returns | Usually the goal |

## Build it yourself

:::tip[Exercise: refactor a task list]
You inherit `tasks.py`, 120 lines in one file. It reads commands from the terminal, parses `add`, `mark 2` and `list`, keeps tasks in a list, and saves them to `tasks.json` after every command. Plan the split: name each module, finish "This module is responsible for ..." for each, state which way the imports point, and say what you would do before moving a single line.
:::

<details>
<summary>Model answer</summary>

1. **Before moving anything:** write characterisation tests that run the current program on a few command sequences and record the output and the saved file. These are the evidence that behaviour did not change.
2. **Modules:** `parser` turns a line of text into a command value. `tasklist` holds tasks and the rules for add, mark, and list. `storage` is the only module that knows the JSON layout. `ui` reads input, prints output, and calls the others.
3. **Import direction:** `ui` imports `parser`, `tasklist` and `storage`. `storage` imports `tasklist` to rebuild tasks. `tasklist` imports none of these. Dependencies point inwards to the rules.
4. **Steps:** one move at a time, rerun the tests, commit. Keep feature work out of the refactor commits so a reviewer can check that behaviour did not change.

A weaker answer splits by layer of code ("helpers", "classes") rather than by reason to change. The test is: what change would make me open this file?

</details>

:::tip[Exercise: spot the coupling]
Name the coupling form and the fix.

1. `report.py` reads `task["status"] == "D"` to find done tasks.
2. `export(tasks, as_csv=True)`
3. A test must call `db.connect()` before `count_tasks()` or it crashes.
:::

<details>
<summary>Model answer</summary>

1. External or content coupling to the storage representation. Give `Task` an `is_done()` operation so the code `"D"` lives in one place.
2. Control coupling. Split into `export_csv` and `export_json`.
3. Temporal coupling. Make the dependency explicit by passing a connection in, `count_tasks(conn)`, so the wrong order cannot be written.

</details>

## Misconceptions

- **"More classes means better design."** Design is about where responsibilities live, not how many constructs exist. A function is often the right home.
- **"Splitting is always good."** Split when a part has more than one reason to change. Splitting a cohesive part only adds coupling between the pieces.
- **"A private underscore means Python protects it."** It is a convention only. The leading underscore says "not part of the interface".
- **"Refactoring can include a small fix."** Then a reviewer cannot tell whether a changed output is the fix or a mistake. Keep structure changes and behaviour changes in separate commits.

<details>
<summary>Check yourself: why does passing `today` in, rather than calling `date.today()` inside, count as a design improvement and not just a testing trick?</summary>

It removes a hidden dependency on the clock, which is global state. The function now says in its signature everything it needs, so callers, tests, and future readers all see the same contract. Easier testing is the symptom. Lower coupling is the cause.

</details>
