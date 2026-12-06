
// ========================================
//          VOTING SYSTEM
// ========================================

// 1. Candidate data
const candidates = [
    { id: 1, name: "Candidate A", votes: 0 },
    { id: 2, name: "Candidate B", votes: 0 },
    { id: 3, name: "Candidate C", votes: 0 }
];

// 2. Store voters who have already voted
const votedUsers = new Set();

// 3. Election status
let electionActive = true;


// ========================================
//          CAST A VOTE
// ========================================

function castVote(voterId, candidateId) {

    // Check whether election is active
    if (!electionActive) {
        console.log("Voting is currently closed.");
        return;
    }

    // Validate voter ID
    if (!voterId || typeof voterId !== "string") {
        console.log("Invalid voter ID.");
        return;
    }

    // Check whether voter has already voted
    if (votedUsers.has(voterId)) {
        console.log("You have already voted!");
        return;
    }

    // Find selected candidate
    const candidate = candidates.find(
        candidate => candidate.id === candidateId
    );

    // Validate candidate
    if (!candidate) {
        console.log("Invalid candidate selection.");
        return;
    }

    // Register vote
    candidate.votes++;

    // Mark voter as having voted
    votedUsers.add(voterId);

    console.log(`Vote successfully cast for ${candidate.name}!`);
}


// ========================================
//          DISPLAY CANDIDATES
// ========================================

function displayCandidates() {

    console.log("\n--- CANDIDATES ---");

    candidates.forEach(candidate => {
        console.log(
            `${candidate.id}. ${candidate.name}`
        );
    });
}


// ========================================
//          DISPLAY VOTE COUNTS
// ========================================

function displayResults() {

    console.log("\n--- ELECTION RESULTS ---");

    candidates.forEach(candidate => {
        console.log(
            `${candidate.name}: ${candidate.votes} votes`
        );
    });
}


// ========================================
//          DECLARE WINNER
// ========================================

function declareWinner() {

    if (electionActive) {
        console.log("Close voting before declaring the winner.");
        return;
    }

    const highestVotes = Math.max(
        ...candidates.map(candidate => candidate.votes)
    );

    const winners = candidates.filter(
        candidate => candidate.votes === highestVotes
    );

    if (highestVotes === 0) {
        console.log("No votes were cast.");
        return;
    }

    if (winners.length > 1) {
        console.log("\nElection ended in a TIE!");

        winners.forEach(winner => {
            console.log(winner.name);
        });

        return;
    }

    console.log(`\nWINNER: ${winners[0].name}`);
    console.log(`Total votes: ${winners[0].votes}`);
}


// ========================================
//          CONTROL ELECTION
// ========================================

function closeElection() {

    electionActive = false;

    console.log("\nVoting has been closed.");
}


// ========================================
//          TEST THE SYSTEM
// ========================================

displayCandidates();

castVote("V001", 1);
castVote("V002", 2);
castVote("V003", 1);
castVote("V004", 3);

// Duplicate vote attempt
castVote("V001", 2);

// Invalid candidate attempt
castVote("V005", 99);

displayResults();

closeElection();

declareWinner();
