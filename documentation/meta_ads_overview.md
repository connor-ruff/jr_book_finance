# How Meta Ads Work (and How Jen's Account Uses Them)

> Parts of this are general Meta knowledge. Parts are **inferred from the account data** pulled on 2026-12-06
> (campaign/ad set/ad names, objectives, 30 days of spend). Inferences are marked as such. Nothing here
> comes from talking to the person who runs the ads, so treat the "how it appears she uses them" section
> as educated guesses to confirm.

---

## Part 1: The ELI5

Imagine you want to tell people about a book, so you pay to put posters up around town.

Meta (Facebook + Instagram) is the town. You pay Meta to show your "posters" to people scrolling.
Meta organizes your posters in **three layers**, like folders inside folders:

```
AD ACCOUNT        "The whole business". One bank card, one bill.
 └─ CAMPAIGN      "What am I trying to accomplish?"
     └─ AD SET    "Who do I show it to, where, when, and for how much money?"
         └─ AD    "The actual poster people see."
```

### Campaign = the goal
A campaign answers: **"What do I want people to do?"**
Examples: visit my website, watch my video, like my post, buy something.
You pick one goal per campaign. This is called the **objective**.

> Think: "I want to run a *get-people-to-click-the-book-link* campaign."

### Ad Set = the audience + budget + schedule
An ad set answers: **"Who sees it, and how much do I pay?"**
It holds things like:
- **Audience**: country, language, age, interests ("people in Italy who like thrillers")
- **Budget**: e.g. $10 per day
- **Schedule**: start and end dates
- **Placements**: Facebook feed, Instagram Reels, Stories, etc.

> Think: "Show it to Italian thriller readers, spend $10/day, run it for two weeks."

### Ad = the creative
An ad is **the thing a person actually sees**: the image or video, the text, the headline, the button
("Shop Now"), and the link it goes to.

> Think: "A picture of the book cover with the words 'She knew too much.'"

### How they fit together
- One **campaign** can have **many ad sets** (try different audiences for the same goal).
- One **ad set** can have **many ads** (try different images/videos on the same audience and see which wins).
- Each ad belongs to exactly **one** ad set, and each ad set belongs to exactly **one** campaign.

**Who decides which ad gets shown?** Meta does, automatically. The owner sets the budget at the ad set (or
campaign) level, but there is no per-ad weight setting. Meta's delivery system favors the ad it predicts
will get the most clicks (or whatever the objective is), which often means early leaders absorb most of the spend and
weaker ads get little. It's not a fair A/B test. The owner's levers are pausing ads, adding ads, or using Meta's
separate A/B test tool.

**The money lives at the ad set level** (budget), and **spend is tracked per ad**, then added up through the layers.
So: ad spend → rolls up into ad set spend → rolls up into campaign spend → rolls up into account spend.

### An analogy to lock it in
A restaurant chain runs a promotion:
- **Campaign**: "Get people into the restaurant this month."
- **Ad sets**: "College students near campus, $20/day" and "Families in the suburbs, $30/day."
- **Ads**: Within each, three different flyers. The manager doesn't choose how often each is handed out; Meta's system notices which one brings more people in the door and automatically shows it more.

---

## Part 2: A few more terms you'll see

| Term | Plain English |
|---|---|
| **Impressions** | How many times the ad was shown. One person seeing it twice = 2 impressions. |
| **Reach** | How many *different people* saw it. |
| **Clicks** | How many times someone clicked. |
| **Spend** | Money Meta charged you. |
| **CPC** | Cost per click = spend ÷ clicks. |
| **CPM** | Cost per 1,000 impressions. |
| **Objective** | The goal of the campaign (traffic, engagement, sales, etc.). |
| **Status** | `ACTIVE` (running) or `PAUSED` (off). Paused campaigns keep their history but spend nothing. |
| **Copy / Duplicate** | A one-click clone of a campaign, ad set or ad. Meta adds " - Copy" to the name. |

**Important idea:** Meta only knows what happens *on Meta* (who saw it, who clicked). It does **not** automatically
know whether someone then bought the book on Amazon/Kobo. That sales data comes from the retailers, which is
exactly why this repo has separate pipelines for KDP, Kobo, etc.

---

## Part 3: How Jen's account appears to be set up

Numbers below are from the API pull on 2026-12-06 (all-time structure, last 30 days of spend).

### Size and shape
- **201 campaigns**, **237 ad sets**, **647 ads**.
- Only **8 campaigns are ACTIVE**. The other **193 are PAUSED**: a long history of past tests.
- **Mostly one ad set per campaign** (185 of 201 campaigns have exactly 1). Ads per ad set varies widely;
  most have 1, some have a handful, and a few have 25+.
- The structure is therefore effectively **"one campaign ≈ one audience ≈ a few creatives"**, rather than the
  textbook "few campaigns, many ad sets."

### What the campaigns are optimized for
| Objective | Campaigns |
|---|---|
| `OUTCOME_TRAFFIC` | 131 |
| `LINK_CLICKS` | 67 |
| `POST_ENGAGEMENT` | 3 |

`LINK_CLICKS` is the older name for the same idea as `OUTCOME_TRAFFIC`. **Essentially every campaign is a
"send people to a link" campaign.** *(Inference: the link is a retailer page such as Amazon or Kobo.
Several names mention "Kobo" and "Amazon".)*

Meta is being paid to get **clicks**, not **purchases**. Meta cannot see book sales, so **you can't compute
true ROI from Meta alone**. It has to be joined to retailer royalty data.

### How campaigns appear to be named
Names mix several things with no strict convention:

- **Language / market**: Italian, Italy, German, Dutch, French, Spanish, "U.S."
- **Book / series** *(inference, to confirm)*: "Lies", "Tree" / "Under the Tree", "Victoria", "Last Seat",
  "Confess", "FBI & CDC", "Vanished", "Escaped", "TNK"
- **Dates**: "Nov 2026", "10.23.26", "August 7th"
- **Process notes**: "Copy", "Copy 7", "manual settings", "recommended settings", "take 2", "reel"

So the working pattern looks like: **pick a book, pick a country/language, launch a campaign, watch it, pause it if it
doesn't work, duplicate the winners with tweaks.** The "- Copy" suffixes and "manual settings vs. recommended
settings" notes suggest she tests Meta's suggested settings against her own.

**Language is a big deal here.** Many campaigns are for translated editions (Italian, Dutch, German, French,
Spanish), each aimed at the matching country.

### Ad sets and ads
- Ad set names are usually the campaign name + a number (e.g. "Italy Tree 1"), so audience details (age,
  interests, budget) **are not visible in the names**. We'd have to pull those fields from the API separately.
- Ad names describe the creative type: "images", "reel", "video", "single image", "snowfall video",
  "avalanche ad", "Dutch image + AI image and video".

### Recent activity (Nov 6 – Dec 5, 2026)
- About **$2,096 spent**, **~706K impressions**, **~45.7K clicks**: roughly **$0.046 per click** overall.
  *(Very cheap clicks, which is typical of foreign-language traffic campaigns. Whether those clicks turn into
  sales is the open question.)*
- Top spenders were **Italian Lies – Nov 2026** (~$318), **Under the Tree in U.S.** (~$285), **Italy Tree** (~$256),
  **Victoria Italy 2026** (~$248), **Dutch Lies 2026** (~$175) and **German Lies 2026** (~$166).
- Spend is **concentrated in Italy, the Netherlands and Germany**, plus a U.S. campaign.

---

## Part 4: What this means for the finance app

**Where each piece of data lives in the API**

| Question | Level to pull | Key parameters |
|---|---|---|
| Total spend per day | Account `insights` | `time_increment=1` |
| Spend per day **per campaign** | `insights` | `level=campaign&time_increment=1` |
| Spend per day per ad | `insights` | `level=ad&time_increment=1` |
| What are the campaign/ad set/ad names? | `campaigns`, `adsets`, `ads` | `fields=id,name,...` |

**The "spend by book" problem.** Meta has no "book" field. The only link is the **name**, and the names
aren't consistent. Practical approaches:

1. **Mapping table** (recommended): a `campaign_id → book` table, kept in Snowflake. Survives renames and
   copies, but someone has to classify the 201 campaigns once, then new ones as they appear.
2. **Name matching**: rules like "name contains 'Lies' → book X". Quick, but breaks on typos and new naming styles.
3. **Fix it at the source**: ask whoever runs the ads to add the book to every campaign name (e.g.
   `[LIES] Italy – Nov 2026`). This is the cleanest long-term fix.

**Things to remember when analyzing**
- Copies create new campaign IDs. A "- Copy" campaign is a *new* row, so don't assume one book = one campaign.
- Daily rows only exist for days with spend, so fill in missing days when charting.
- Check the account **currency** before comparing spend to royalties.
- Meta reports in the **ad account's timezone**, which may differ from KDP/Kobo reporting days.
- Clicks ≠ sales. Compare against royalties by date and market to estimate effectiveness.

---

## Open questions to confirm with the person running the ads
- Which book does each name ("Lies", "Tree", "Victoria", "Last Seat", etc.) correspond to?
- Where do the ads send people (Amazon, Kobo, a landing page, a mix)?
- What are the typical daily budgets per ad set?
- Is anything tracked on the destination side (e.g. Meta Pixel, affiliate or UTM links)?
