---
title: Workflow or agent
description: Who chooses the next step, and how to compare the two fairly.
sidebar:
  order: 1
---

The difference is who decides the next step.

| | Workflow | Agent |
| --- | --- | --- |
| Next step chosen by | Code | The model |
| Model calls | Fixed | Varies |
| Cost and time | Predictable | Grows with steps |
| Can fetch data it was not given | No | Yes, through tools |
| Typical failure | Missing information, so it refuses or guesses | Wrong tool, loops, gives up early, answers without checking |

Choose the least autonomy that does the job. When the steps are known in advance, a workflow is cheaper, faster, and easier to test. An agent earns its cost when the path depends on what earlier steps find.

Compare by kind of question and by cost per correct answer, not by overall accuracy. An agent can be worse than a workflow on easy questions while costing more on all of them.

## A missing lookup is not a reason for autonomy

A leave question needs the employee's record and the handbook. A fixed workflow that retrieves only the handbook scores nothing on record questions, however good the prompt, because the record never reaches it. Either add a record lookup to the workflow, if every question needs it, or give an agent a record tool, if only some questions do. The first is a design fix.

Some tasks need neither. Applying for leave can be a form, with rules in code and a person's approval. There is nothing for a model to decide.

"The agent scored 3 points higher overall" is not enough. Break the comparison down by question kind and report cost per correct answer.

Next: [Tools, the loop and stopping rules](/10-agents/tools-loop-and-stopping/).
