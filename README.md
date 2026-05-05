## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm

---

### Installation

```bash
git clone git@github.com:rafalos/footyscores-validator.git
cd footyscores-validator
npm install
npm run dev
```
App will be available at:
http://localhost:5173

### Build
```bash
npm run build
```
### Deployment

The application is a static frontend and can be deployed to any static hosting provider.

## About project

### Data retrieving

When the user triggers the data fetching mechanism, the application first retrieves main schedule data from the source API. This dataset contains metadata for all football events. Since the schedule response does not include full match details (such as lineups or detailed results), additional requests are required. After filtering out non-match events, schedule is mapped to single identifiers - match codes. These identifiers are then used to fetch detailed match data from a separate endpoint.

All match detail requests are executed in parallel, and the results are merged with base schedule data to produce complete representation of each match

the final dataset is sorted by kickoff time `startDate` to ensure deterministic and chronological ordering in the UI

### Data Transformation

Raw API responses are normalized and transformed into a consistent internal data model before being mapped and merged to the final output structure.

Key transformations include:

* extracting team names from the `start` array
* resolving home/away teams based on `HOME_AWAY` metadata
* computing the final score from the `TOT` period in `result.periods`
* mapping venue and kickoff information to the target format
* extracting goal events from `playByPlay` match event table

Assumptions regarding missing or incomplete data:
* due to lack of possibility to accurately determine the type of each goal (e.g. `open_play`, `header`, `penalty`) the type of every goal was set to `open_play`
* goals scored during penalty shootouts are represented as occurring in the 120th minute, as no separate structure for shootout events is provided.
* the `season` field value was set to `2024` due to specificity of event itself.

### Design Decisions & Trade-offs

To ensure complete match data (including lineups and detailed results), the application performs additional requests for each match. While this increases the number of network calls, it guarantees data completeness required for accurate endpoint generation.

All detail requests are executed in parallel to minimize total loading time.

An alternative approach (lazy loading match details on demand) was considered but rejected, as it would not allow generating the full dataset required for export and validation.

As a bonus, the user can trigger automatic JSON comparison to validate the generated result against an expected response coming from FootyScores API. Due to the lack of access FootyScores API access, a mock API and simulated comparison mechanism were implemented for demonstration purposes, with results reflected in the UI. The mock validation layer intentionally applies a 20% probability of returning a corrupted response. This behavior is designed to simulate unreliable external API responses and verify the application's resilience, error handling, and validation flow.
