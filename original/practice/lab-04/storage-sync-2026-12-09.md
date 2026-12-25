# Storage sync, Wednesday 9 December 2026, 10:00

Recorded with the meeting app. Automatic transcript, not edited.
Participants: Lena Ortiz (team lead), Tomás Ferrer, Priya Nair.

[00:00:04] Lena: Okay, it's recording. Sorry if I'm scattered, my son's home with a fever, so if I drop off, that's why.
[00:00:13] Lena: Two things. The book club demo on the eighteenth, and C1 and C2. D-0001 says tags first. I want to check that still holds.
[00:00:24] Priya: In principle, yes. Tags are the demo.
[00:00:29] Lena: Tomás, where's C2?
[00:00:33] Tomás: On my branch, c2-file-version. SCHEMA_VERSION is in models, saves write version 2, the object with version and books. A version it doesn't know gets refused with the error from the issue, exit code one.
[00:00:51] Lena: And old files? People in the club already have shelves.
[00:00:55] Tomás: Version 1 files, yeah. The fixture's in, a real file written by the current code, and the test's there.
[00:01:04] Lena: Good.
[00:01:06] Tomás: Nothing's merged. I keep it on top of main.
[00:01:12] Lena: Fine. Priya?
[00:01:15] Priya: C1 isn't started. I was waiting for this meeting, honestly.
[00:02:38] Lena: So, the demo. The club wants to tag books by meeting month and by who suggested them. That's what I want to show on the eighteenth. Tags on add and tags in the list.
[00:02:57] Priya: I can take C1.
[00:03:01] Lena: Why wait for a meeting, then? D-0001 says C1 goes first.
[00:03:06] Priya: Because Tomás keeps saying it's the wrong way round.
[00:03:10] Tomás: It is. If tags land first, they land in a bare list. The file changes shape and nothing in it says so.
[00:03:21] Tomás: Anyone in the club still on last week's shelf opens a tagged file and it crashes. Book doesn't know what tags is.
[00:03:30] Lena: Crashes how?
[00:03:32] Tomás: from_dict gets a key it doesn't know. TypeError. And there's no version to give them a proper message.
[00:03:41] Lena: We knew that two weeks ago. We still said C1 first, because one version with tags is less code.
[00:03:49] Tomás: Two weeks ago nobody in the club had the tool.
[00:03:53] Lena: Hm.
[00:04:31] Priya: Can I bring up the filter? C1 has list dash dash tag in it. Do we need that for the demo?
[00:04:39] Lena: The club asked for it. "Show me only the ones for next month."
[00:04:45] Priya: It's half of C1. And it's the part that collides with S1 in list_books.
[00:04:52] Lena: Let's come back to that.
[00:06:09] Lena: Someone in the club also asked for a spreadsheet of what they've read. Export, maybe. We'll see after the demo.
[00:06:19] Tomás: S4 is already in the catalog.
[00:06:22] Lena: Not now. After.
[00:08:02] [inaudible, two people talking]
[00:09:14] Priya: If C2 goes first, C1 has to bump the version, right? Version 3.
[00:09:20] Tomás: Or I put tags in version 2 now and there's never a version without tags.
[00:09:26] Priya: That's C1 first with extra steps.
[00:09:29] Tomás: Ha. Fair.
[00:11:47] Lena: How far is C2 from done?
[00:11:51] Tomás: Not far. Depends on what we decide.
[00:12:29] Lena: Priya, if you started C1 today, would it be ready for the eighteenth?
[00:12:35] Priya: Storing and showing tags, yes. With the filter, tight.
[00:14:04] Lena: I don't want to decide this in a rush. Let's list what changes either way.
[00:14:11] Tomás: Whichever goes second rebases and fixes test_store. That's the same both ways.
[00:14:19] Priya: The difference is whether there's ever a file with tags and no version.
[00:16:38] Lena: Let me open D-0001 again. Right. "One version with tags means less code." That's still true.
[00:17:54] Tomás: Can I say one thing about timing before we decide?
[00:18:00] Lena: Go.
[00:18:02] Tomás: I'm out from the fifteenth, so whatever we
[00:18:42] [Recording stopped. The rest of the meeting was not recorded.]
