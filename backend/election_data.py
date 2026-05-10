# VoteWise — Hardcoded Election Data for India

ELECTION_PHASES = [
    {
        "id": "phase-1",
        "phase_number": 1,
        "title": "Election Announcement",
        "description": "ECI issues Model Code of Conduct + official schedule.",
        "duration": "1 day",
        "key_body": "Election Commission of India (ECI)"
    },
    {
        "id": "phase-2",
        "phase_number": 2,
        "title": "Nominations & Scrutiny",
        "description": "Candidates file nomination papers, ECI scrutinizes eligibility, withdrawal deadline.",
        "duration": "~2 weeks",
        "key_body": "Returning Officer"
    },
    {
        "id": "phase-3",
        "phase_number": 3,
        "title": "Campaign Period",
        "description": "Political parties and candidates campaign. MCC strictly enforced. Ends 48hrs before voting.",
        "duration": "3-4 weeks",
        "key_body": "ECI + political parties"
    },
    {
        "id": "phase-4",
        "phase_number": 4,
        "title": "Voting Day",
        "description": "Citizens vote via EVM. VVPAT slip confirms vote. Can be multiple phases across different constituencies.",
        "duration": "1 day per phase",
        "key_body": "Polling Officers"
    },
    {
        "id": "phase-5",
        "phase_number": 5,
        "title": "Counting Day",
        "description": "EVMs opened, votes counted under observer watch. Results declared constituency by constituency.",
        "duration": "1 day",
        "key_body": "Returning Officer + ECI observers"
    },
    {
        "id": "phase-6",
        "phase_number": 6,
        "title": "Results & Oath",
        "description": "Winning candidates declared, President/Governor invites majority party to form government. PM/CM takes oath of office.",
        "duration": "1-2 weeks",
        "key_body": "President / Governor"
    }
]

VOTER_REGISTRATION_STEPS = [
    {
        "id": "step-1",
        "step_number": 1,
        "title": "Check Eligibility",
        "description": "Indian citizen, 18+ years, ordinary resident of constituency.",
        "action_url": "https://voters.eci.gov.in",
        "tip": "NRIs can also register under overseas voter category"
    },
    {
        "id": "step-2",
        "step_number": 2,
        "title": "Gather Documents",
        "description": "Proof of age (Aadhaar/PAN/passport), proof of address (utility bill/bank passbook).",
        "action_url": None,
        "tip": "Aadhaar alone sufficient for most states"
    },
    {
        "id": "step-3",
        "step_number": 3,
        "title": "Fill Form 6",
        "description": "New voter registration form. Available online on Voter Helpline portal.",
        "action_url": "https://voters.eci.gov.in/register-as-new-voter",
        "tip": "Form 6A for overseas voters"
    },
    {
        "id": "step-4",
        "step_number": 4,
        "title": "Submit Application",
        "description": "Submit online or at nearest Booth Level Officer (BLO) / ERO office.",
        "action_url": "https://voters.eci.gov.in",
        "tip": "Online submission faster, get acknowledgement number"
    },
    {
        "id": "step-5",
        "step_number": 5,
        "title": "Application Verification",
        "description": "BLO visits your address to verify details. Takes 2-4 weeks.",
        "action_url": None,
        "tip": "Stay available on registered mobile number"
    },
    {
        "id": "step-6",
        "step_number": 6,
        "title": "Check Status",
        "description": "Track application on Voter Helpline portal using acknowledgement number.",
        "action_url": "https://voters.eci.gov.in/track-application-status",
        "tip": "Also check via 1950 helpline or Voter Helpline app"
    },
    {
        "id": "step-7",
        "step_number": 7,
        "title": "Download Voter ID",
        "description": "e-EPIC (digital voter ID) available to download once approved. Physical card sent by post.",
        "action_url": "https://voters.eci.gov.in/e-epic",
        "tip": "e-EPIC is valid ID proof for voting, same as physical card"
    }
]

ELECTION_GLOSSARY = {
    "ECI": "Election Commission of India, the constitutional body responsible for administering elections in India.",
    "EVM": "Electronic Voting Machine, the standard tool used to record votes electronically in Indian elections.",
    "VVPAT": "Voter Verifiable Paper Audit Trail, a machine that prints a paper slip to confirm the voter's choice.",
    "MCC": "Model Code of Conduct, a set of guidelines issued by the ECI for political parties and candidates during elections.",
    "EPIC": "Election Photo Identity Card, the official voter identification document issued by the ECI.",
    "BLO": "Booth Level Officer, a local government officer responsible for voter list maintenance at the polling station level.",
    "ERO": "Electoral Registration Officer, the official responsible for the preparation and revision of electoral rolls in a constituency.",
    "Constituency": "A specific geographical area represented by an elected official in a legislative body.",
    "Lok Sabha": "The lower house of India's Parliament, directly elected by the people of India.",
    "Vidhan Sabha": "The State Legislative Assembly, the lower house of a state legislature in India.",
    "Rajya Sabha": "The upper house of India's Parliament, representing the states and union territories.",
    "By-election": "An election held to fill a vacancy that arises during the term of a legislative body.",
    "Returning Officer": "The official responsible for overseeing the election process and declaring results in a specific constituency.",
    "Form 6": "The official application form for registration as a new voter in the Indian electoral roll.",
    "e-EPIC": "A digital version of the Election Photo Identity Card that can be downloaded and used as valid ID proof."
}
