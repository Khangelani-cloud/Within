// Each line pairs a conversation starter with an optional follow-up.
const topics = [
['Self-discovery','sun',0,`
2 When do you feel most like yourself?|Who gets to see that version of you most often?
1 What tiny detail would give away which room is yours?|What story would you tell about it?
1 What kind of compliment stays with you for days?|Whose opinion carries the most weight?
2 What do people mistake for confidence in you?|What does it actually feel like inside?
2 When did you last surprise yourself with your reaction?|What did you learn about your limits?
3 Which part of yourself have you spent years trying to earn permission to be?|Where did you learn you needed permission?
3 What do you quietly hope someone will notice about you?|How would it feel to ask for that recognition?
3 What would you stop doing if nobody could be disappointed in you?|What would fill that space?
1 What do you happily spend an hour explaining?|How did you get hooked?
2 What trait do you love in friends but struggle to accept in yourself?|What would a friend say in your defense?
`],
['Relationships','heart',-24,`
1 What ordinary gesture makes you feel loved?|When did someone last do that for you?
2 How do you know a disagreement is really over?|What helps you feel close again?
3 What have you called love that you now understand differently?|How has that changed what you ask for?
2 When you go quiet, what do you wish someone would do?|How could you tell them before it happens?
1 What small tradition would you start with someone you love?|What would keep it going on a busy week?
3 Which boundary took you the longest to set?|What did you fear would happen?
2 What does loyalty look like when you disagree in public?|Would your answer change in private?
1 Which shared chore makes surprisingly good quality time?|Who makes it feel that way?
3 What’s hard for you to receive, even from someone you trust?|What would make it easier to accept?
2 How has your idea of romance changed over time?|Which moment changed it?
`],
['Life scenarios','compass',26,`
2 A friend takes credit for your idea in a meeting. What do you say?|Would you react differently if they were your boss?
1 A train delay gives you three hours in a new town. Where do you go?|What would you hope to stumble on?
3 You can afford to help a relative only by delaying your own dream. How do you decide?|What would you expect in return?
2 Someone apologizes years after hurting you. What do you want to hear?|What would you still want to keep private?
1 You’re hosting dinner for strangers. How do you break the ice?|What would help the quietest guest feel welcome?
3 A close friend asks you to cover for a lie. Where do you draw the line?|Who else might pay the price of that choice?
2 Your group picks a trip you can’t afford. How do you respond?|What makes talking about money easier?
1 You get a surprise day off with no phone. How do you spend it?|Which part could you bring into a normal day?
2 You overhear a stranger being mocked. What would you do first?|What would make you hesitate?
3 Your dream job means leaving someone who depends on you. What do you weigh first?|Whose advice would you trust?
`],
['Growing up','sprout',80,`
1 Which childhood smell could take you back in an instant?|Who else is in that memory?
2 What did the adults around you teach you about rest?|How does that show up on your days off?
3 What did you have to figure out too early?|What would you tell a child facing it now?
1 What was the best place to hide as a kid?|What made it feel like yours?
2 Which family saying do you catch yourself repeating?|What part do you still believe?
3 What was hard to say out loud in your home growing up?|How do you talk about it today?
2 When did you first see an adult as someone still figuring life out?|How did that change your relationship?
1 Which childhood rule seems funniest now?|Would you keep it in your own home?
3 What kind of success was celebrated in your family?|Which achievements went unnoticed?
2 What did your younger self think adulthood would feel like?|Which part came true?
`],
['Friendship','users',148,`
1 Which friend would you trust to order for you?|What else do they know about you?
2 How do you make room for a new friend these days?|What usually gets in the way?
3 Which friendship ending still feels unfinished?|What would you want them to understand?
2 What do you do when you feel left out of a group?|What would you want a friend to notice?
1 What silly ritual keeps a friendship alive for you?|How did it start?
3 When has envy complicated your happiness for a friend?|What did it reveal about your own hopes?
2 What makes someone easy to sit with in silence?|When have you been that person?
1 Who gets the first picture when you see something ridiculous?|Which shared memory explains why?
2 When should friends give advice without being asked?|What makes advice feel respectful?
3 Which role in your friend group are you tired of playing?|What would happen if you stepped back?
`],
['Values','scale',210,`
2 What’s worth doing badly while you learn?|What helps you tolerate being a beginner?
1 Which small act of courtesy do you always appreciate?|Who taught you to notice it?
3 What belief have you changed at a real personal cost?|What made the cost worth paying?
2 When do you value fairness over keeping the peace?|Who taught you to speak up?
3 What would your spending suggest you care about most?|Where would that picture be misleading?
1 What would you happily lend to a neighbor?|What would you hesitate to lend?
2 What do you refuse to rush?|What does taking your time protect?
3 When have you benefited from a rule you think is unfair?|What could you do about it now?
1 Which job deserves more applause?|What invisible work goes into it?
2 What makes someone worthy of a second chance?|When have you needed one yourself?
`],
['Future & purpose','moon',249,`
1 Picture a good Tuesday ten years from now. Where do you wake up?|What’s the first sound you hear?
2 What would you still pursue if you could never put it on a résumé?|What would count as progress?
3 Which dream might belong to someone else’s idea of you?|What would you choose in its place?
1 What would you love to be a beginner at when you’re eighty?|Who would you invite along?
2 What does having enough look like in your daily life?|How would you know you’d arrived?
3 What are you postponing until you feel worthy of it?|What might a small start look like today?
2 What would you like people to come to you for someday?|Who do you turn to for that now?
1 If you opened a tiny shop, what would it sell?|What would make people linger?
3 What do you fear losing if you get everything you want?|How might you protect it?
2 What would you want to pass on to someone a generation younger?|How could you show it through your actions?
`],
['Joy & wonder','sparkles',12,`
1 What free thing makes you feel rich?|When did you last slow down to enjoy it?
2 When did you last lose track of time completely?|What conditions made that possible?
3 What pleasure do you downplay around other people?|Whose judgment are you imagining?
1 Which sound deserves a standing ovation?|Where is the best place to hear it?
2 When has a stranger restored your curiosity about people?|What do you still wonder about them?
1 If your week had a blooper reel, what would be in it?|Who would laugh hardest with you?
3 When have you felt guilty for being happy?|What helped you make room for joy?
2 What beautiful thing did you almost miss recently?|What made you look twice?
1 What would you put in a museum of ordinary delights?|What would the little plaque say?
3 What part of a past life do you miss even though you’re glad it ended?|How could you bring a little of it back?
`]
]
