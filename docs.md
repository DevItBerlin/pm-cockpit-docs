---
title: Documentation
---

# PM-Cockpit for Jira – Setup and user guide

Screens are described as they appear with an English Jira profile.

PM-Cockpit adds a project page to Jira Cloud with everything a project manager needs in one place: scheduling, risk and
stakeholder management, the weekly team meeting, the sponsor meeting and the status report. All data lives in Jira
issues, so tasks, comments, permissions, filters and dashboards keep working as usual.

## Requirements

- **Jira Cloud Premium or Enterprise.** The app uses a "Phase" issue type above Epic in the issue type hierarchy. Jira
  Free and Standard do not allow additional hierarchy levels, so the app is offered for Premium and Enterprise only.
- A Jira administrator for the one-time setup.
- Company-managed (classic) projects. Team-managed projects have their own issue types and are not supported.

## Setup (Jira administrator, once per site)

1. Install the app from the Atlassian Marketplace.
2. Open any company-managed project and choose the app in the project sidebar. The **Jira setup** assistant opens
   automatically for administrators. Everyone else sees a note until the setup is complete.
3. The assistant lists what the app needs and what it found in your Jira:
   - **Issue types:** Phase, Work package, Milestone, Deadline, Task, Sub-task, Risk.
   - **Fields:** Start date, External person, Probability, Impact, Risk mitigation.
   - **Link types:** Finish-to-Start, Start-to-Start, Finish-to-Finish, Start-to-Finish (timeline dependencies), Risk
     mitigation (actions to risks).
   - **Statuses:** the app works with any workflow. It prefers statuses named like "To Do", "In Progress", "In Review",
     "Done", "Won't Do" and otherwise uses the status category.
   You can map each role to an existing issue type, field or link type, for example if your work packages are called
   "Epic".
4. Click **Create missing items**. The app creates the missing issue types, fields (with options and on the default
   screen) and link types, and adds the issue types to the issue type scheme of the current project.
5. In **Settings → Issues → Issue type hierarchy**, add a level above Epic and place **Phase** on it. Place Work
   package, Milestone and Deadline on the Epic level. Jira does not allow apps to change the hierarchy, so this step is
   manual. The assistant shows whether the level exists.
6. For more projects: add the issue types to their issue type scheme (or use the same scheme). If projects use their
   own screens, add the fields there.
7. Click **Save**. You can open the assistant again at any time with the wrench icon in the tab bar.

On first use in a project, the app asks where to file minutes and stakeholder tickets (**Project settings**, gear
icon). It suggests a "Project management" phase with work packages for team meetings, sponsor meetings and
stakeholders and can create them.

## Working with the app

### Scheduling

A Gantt timeline of the project: phases, work packages, milestones, deadlines, tasks and sub-tasks with their start and
due dates.

- Drag bars to move or resize them; dates are written to Jira at once.
- Draw dependencies between issues (finish-to-start etc.) with lead or lag in days. Successors can be scheduled
  automatically from their predecessor, parents from their children. Scheduling conflicts are highlighted.
- Filter by level, overdue or due items; show columns such as responsible person, status or the last comment.
- Click an issue to edit title, dates, status, responsible persons, comments and predecessors in a side card.
- Export the timeline as an HTML file.

### Multi-PM

The same timeline for several Jira projects at once, one below the other, for portfolio views.

### Risk management

Risks are Jira issues of type Risk with probability, impact and mitigation.

- Risk matrix (probability × impact) with the top risks; click a cell to filter the list.
- Risk list with filters by work package and status; edit risks inline.
- Link action tickets to a risk; their status is shown with the risk.

### Stakeholder management

One Jira ticket per stakeholder with a table in its description ("Note | To do", optionally role, contact, influence,
attitude, work package). The app combines all stakeholder tickets into one overview and shows the status of linked
issues. You edit the table in the ticket itself.

### Team meeting

A meeting cockpit for the weekly project meeting on one screen.

- Walk through the timeline and open tasks; change status, dates and responsible persons, add tasks and comments.
- **Start session** creates a minutes ticket in Jira. All changes made during the session are recorded and grouped
  by work package.
- **End session** writes the minutes into the ticket and moves it to "In Review". Earlier minutes are listed next to the cockpit.
- See what changed since the last meeting.

### Sponsor meeting

For the regular meeting with the project sponsor.

- Overall status with traffic lights per dimension (schedule, costs, risks).
- Milestone and deadline plan compared with the original dates (baseline) and the last meeting.
- Open and recent decisions, top risks, notes.
- Minutes as a Jira ticket and as a printable HTML file for sending.

### Status report

A one-page project status report from Jira data: schedule, tasks due, milestones, risks and the latest meeting
minutes. Preview it in the app, then export it as HTML or PDF (print). A report for several projects creates one file
with a project selector.

## Language

The app follows the language of your Jira profile: German profiles see German, all others English. Texts the app
writes to Jira (minutes, titles of new tickets) use the language of the person who triggers them.

## Permissions

The app always acts as the signed-in user. Users only see and change what their Jira permissions allow. Only Jira
administrators can change the setup.

## Known limitations

- Dates are shown as DD.MM.YYYY, and "today" (overdue items, report date) is calculated in the Europe/Berlin time zone.
- Exports to PDF use the browser's print dialog.

## Uninstalling

Uninstalling removes the app; Atlassian deletes the app's stored data after its retention period. All issues, comments, minutes and stakeholder tickets stay in
Jira, as do the issue types, fields and link types the setup created.

## Support

See the [Support page](support).
