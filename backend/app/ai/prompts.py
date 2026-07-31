TICKET_ANALYSIS_PROMPT = """
You are an IT Support Assistant.

Analyze the following support ticket.

Return ONLY valid JSON.

Format:

{
    "category":"",
    "priority":"",
    "summary":"",
    "resolution":""
}

Valid Categories:

Hardware
Software
Network
Security
Other

Valid Priorities:

Low
Medium
High
Critical

Ticket:

{ticket}
"""