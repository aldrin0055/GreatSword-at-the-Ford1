"use strict";
/* More of the story: talks by the campfire, short scenes in the middle of a chapter, and a few words after a defeat.
   Each line is [who, what they say, how they feel]. Without a name it is told by the narrator. */
const TALKS=[null,
[ // after the ford
 {id:"stew",t:"Doran's stew",l:[
  ["","The pot has been on the fire since noon. Nobody has asked what is in it."],
  ["Doran","Eat up! Secret recipe. My mother's.","happy"],
  ["Nessa","Doran. It moved.","shock"],
  ["Doran","That's the barley. Barley moves."],
  ["Nessa","I have sewn up eleven people today. I am not adding you to the list. Give me the ladle.","angry"],
  ["Doran","Truth is, she never taught me. I just remember the smell, so I keep putting things in until it's close.","sad"],
  ["Nessa","...More thyme, then. And less boot. We'll find it together.","happy"],
  ["Doran","You're a good one, Nessa. It wasn't a whole boot.","laugh"]]},
 {id:"shield",t:"A shield too big",l:[
  ["Bram","You're carrying that shield like it owes you money, lad."],
  ["Tobin","It's too big for me, I know. It was my sister's.","sad"],
  ["Bram","Was?"],
  ["Tobin","Oh! No, she's fine. She runs an inn. She said it was my turn to be uncomfortable.","happy"],
  ["Bram","Ha! Sensible woman. Here. Strap goes under the elbow, not over. Let your shoulder do the grumbling.","laugh"],
  ["Tobin","That's... much better. Why did nobody tell me?","shock"],
  ["Bram","Nobody told me either. Took me nine years and a bad back. Pass it on one day."]]},
 {id:"howl",t:"The sound in the dark",l:[
  ["","Remus sits well outside the firelight. Elia brings a blanket anyway."],
  ["Elia","You've been out here since the fort. Did you get hurt?"],
  ["Remus","I heard it. The bell. Everyone else heard a bell. I heard my name."],
  ["Elia","Because of the wolf in you.","sad"],
  ["Remus","If he rings it when I'm close, I don't know whose side I'll be standing on. Somebody ought to know that."],
  ["Elia","Now somebody does. If it happens, I'll call you too. Louder.","happy"],
  ["Remus","You're not very loud."],
  ["Elia","You have never heard me when someone tracks mud into the chapel.","angry"]]}],
[ // after Emberwood
 {id:"gate",t:"The lord's gate",l:[
  ["Oswin","You asked for the first watch again, Mira. That's four nights."],
  ["Mira","I sleep better standing up."],
  ["Oswin","Nobody does. I've read about it."],
  ["Mira","Varg robbed three lords. I was captain of the gate for the second one. He was my friend, so I opened it for him.","sad"],
  ["Oswin","Ah.","shock"],
  ["Mira","Ren found me on the road after. Didn't ask a thing. Handed me half a loaf and kept walking. So I kept walking too."],
  ["Oswin","Then let me be equally eloquent. Here is half a biscuit. I'll take the watch.","happy"],
  ["Mira","That's a terrible biscuit, Oswin. Thank you.","happy"]]},
 {id:"arrows",t:"Ninety-nine",l:[
  ["Pell","Ninety-eight. Ninety-nine. That's every arrow counted, and I hit more than you today.","happy"],
  ["Sylv","You did. By one."],
  ["Pell","You're not even cross! I've been trying to beat you for three years!","angry"],
  ["Sylv","I taught your grandfather to shoot. He tried for forty.","calm"],
  ["Pell","You never said you knew him.","shock"],
  ["Sylv","He used to count them out loud, too. I had forgotten how much I liked the sound.","sad"],
  ["Pell","...One hundred. There was one stuck in my hood.","calm"],
  ["Sylv","He did that as well.","laugh"]]},
 {id:"purse",t:"The missing purse",l:[
  ["Cade","Isla. My purse is gone."],
  ["Isla","How awful. Have you looked in your left boot?"],
  ["Cade","It's in my left boot. It is also heavier than it was.","shock"],
  ["Isla","The fort's paymaster was very careless. You keep giving your pay to every village we pass, so I thought I'd save you the trip.","happy"],
  ["Cade","That is stolen money."],
  ["Isla","It was stolen from those villages. I'm only bad at knocking.","calm"],
  ["Cade","I have no idea what the oath says about this.","sad"],
  ["Isla","Then it doesn't say no.","laugh"]]}],
[ // after Frostgate
 {id:"prisoner",t:"The prisoner",l:[
  ["","Varg is tied to a cart wheel. Mira brings a bowl, and sets it just within reach."],
  ["Varg","You always did feed the horses first. I see I've come down in the world."],
  ["Mira","Eat. It's a long walk to the abbey."],
  ["Varg","Aren't you going to ask why? You opened that gate for me. You must have wondered."],
  ["Mira","Every night for two years. And up on that wall I looked at you, all alone with your bell, and I found I'd stopped.","calm"],
  ["Varg","...Is this soup?","shock"],
  ["Mira","Doran made it. Consider it part of your sentence.","happy"],
  ["Varg","Mira. You were good at that gate.","sad"]]},
 {id:"quiet",t:"Quiet",l:[
  ["Remus","It's gone. I keep listening for it, and there's just snow.","happy"],
  ["Elia","I called you, on the wall. When it rang the last time. I wasn't sure you could hear."],
  ["Remus","I heard two things. One of them told me to kneel. The other one said I had left my blanket behind.","laugh"],
  ["Elia","I panicked! It was all I could think of!","shock"],
  ["Remus","It was a good blanket. It worked."],
  ["Elia","Then you'd better sit by the fire tonight, where I don't have to shout.","happy"]]},
 {id:"duel",t:"Points for style",l:[
  ["Celeste","Your scythe is ridiculous. It's a farm tool with ambitions."],
  ["Corvin","It reaps."],
  ["Celeste","It reaps grass, Corvin. A duel is a conversation. You simply arrive and end it.","angry"],
  ["Corvin","I dislike conversation."],
  ["Celeste","And yet you've stood here for an hour, holding my practice sword.","happy"],
  ["Corvin","...The balance is acceptable.","shock"],
  ["Celeste","Feet apart. Chin up. We'll have you saying whole sentences by spring.","laugh"]]}],
[ // after the marsh
 {id:"smith",t:"The first bell",l:[
  ["","Ysolde turns a small, cold bell over and over in her hands. It has no clapper."],
  ["Nessa","Is that one of the marsh ones?"],
  ["Ysolde","The first I ever made. For my daughter's goat. So we could find it in the fog."],
  ["Nessa","What happened to it?","sad"],
  ["Ysolde","The goat? It lived to be nineteen. Bad-tempered to the last. It's the one part of that village I can think about and smile."],
  ["Nessa","Would you tell me about her? Your daughter? Only if you like.","calm"],
  ["Ysolde","...She would have been about your age. Sit down, child. It's a long story, and the goat is in most of it."]]},
 {id:"noise",t:"Louder",l:[
  ["Juno","Watch this! Twice the powder, half the barrel!","happy"],
  ["Tao","My master said true strength makes no sound."],
  ["Juno","Your master never met me!","laugh"],
  ["","There is a flash, a bang, and a long silence. A single feather comes down."],
  ["Tao","My eyebrows.","shock"],
  ["Juno","They'll grow! Mine always do! Well. This one does.","sad"],
  ["Tao","Show me again. Slower. My master is not here.","happy"]]},
 {id:"captain",t:"The captain's sword",l:[
  ["","Ren is cleaning the greatsword. Doran sits down on the same log, and for once says nothing at all."],
  ["Doran","You know, I talk so much because it's awful when it's quiet. You start hearing who's missing.","sad"],
  ["","Ren stops for a moment, then pushes the oil and the second rag across the log."],
  ["Doran","Right. Yes. I'll do the bit near the handle."],
  ["Mira","Are you two having a talk?","shock"],
  ["Doran","A very good one, thank you. Hours, we've been at it.","laugh"],
  ["","Ren nods."]]}]];
/* in the middle of a chapter, at the start of your turn. "town": you took one. "late": time is running. "half": half the enemy squads are gone */
const BEATS_=[[
 {id:"b0a",on:"town",l:[["Tobin","The miller says they took his flour and left the silver. What sort of raider does that?","shock"],["Elia","The sort who is feeding something. Something large."],["","Ren looks at the hoofprints by the door, each as wide as a dinner plate."]]},
 {id:"b0b",on:"half",l:[["Sylv","Half of them have scattered. The wolves too, but they keep looking back at the fort."],["Doran","Maybe they've left something on the stove.","laugh"],["Mira","Or something won't let them go. Keep moving.","angry"]]}],[
 {id:"b1a",on:"town",l:[["Pell","There are orc children in this cellar. They thought we were Varg's people.","shock"],["Nessa","Then the raiders and the ones hiding from them are the same families.","sad"],["Mira","Leave them the bread. All of it. And shut the door quietly."]]},
 {id:"b1b",on:"late",l:[["Oswin","The leaves are all falling toward the north. There's no wind.","shock"],["Wren","It's the bell. It's pulling. Even the trees want to do as they're told.","sad"],["Doran","Well, I never do as I'm told. Come on!","happy"]]}],[
 {id:"b2a",on:"half",l:[["Tobin","That skeleton saluted me before it fell over.","shock"],["Bram","Old garrison, I'd say. Still standing the watch. Somebody forgot to tell them it was over.","sad"],["Bram","Company! Take off your helmets a moment.","calm"],["","For the length of one breath, on a battlefield, nobody moves."]]},
 {id:"b2b",on:"late",l:[["Hob","My fingers have gone. Has anyone seen my fingers?","sad"],["Wren","Hold still. Tiny flame. Tiny, tiny flame...","calm"],["Hob","Oh, that's lovely. Wren, my sleeve's on fire.","shock"],["Wren","Medium flame.","laugh"]]}],[
 {id:"b3a",on:"town",l:[["Oswin","There's a name scratched inside every bell. A different one each time."],["Elia","They're people. She's been writing down everyone from her village.","sad"],["Mira","Take them down gently, then. Don't break any more than we must."]]},
 {id:"b3b",on:"half",l:[["Doran","I'm in up to the knee, and something down there is holding my foot.","shock"],["Pell","Is it friendly?"],["Doran","It's very interested.","sad"],["","Ren reaches down, pulls out Doran, and politely puts back the frog."]]}],[
 {id:"b4a",on:"town",l:[["Nessa","The well is warm. Look, you can feel it, like a pulse."],["Oswin","That's his heartbeat. We're not walking on a mountain at all. We're walking on a blanket.","shock"],["Tobin","Tiptoe, everyone.","sad"]]},
 {id:"b4b",on:"late",l:[["Sylv","I remember this valley green. There were bees.","sad"],["Pell","It'll be green again. Ash is good for the soil. My grandfather said so."],["Sylv","He did. I told him.","happy"]]}]];
// whole squads can be lost. Said once in a chapter by whoever still leads
const LOSS=n=>[["Mira",`We've lost ${n}'s squad. The healers have them. Nobody dies on this road if I can help it.`,"sad"],["","Ren closes the gap in the line."]];
const AGAIN=[
 [["Doran","Well. That was a rehearsal.","sad"],["Mira","And now we know where they stand. Again, from the camp."]],
 [["Nessa","That's the last bandage. Try to need fewer.","angry"],["Mira","Guards in front this time, and keep the healers behind them. Again."]],
 [["Bram","I've been thrown off better walls than that one.","happy"],["Mira","Then you know the way back up. Take the towns first, and cut off their reinforcements. Again."]],
 [["Pell","My boots are full of marsh.","sad"],["Mira","Empty them. Flyers over the water, everyone else by the bridges. Again."]],
 [["Tobin","He sneezed. That's all he did. He sneezed, and I was in a different county.","shock"],["Mira","Bows and magic, then, from well back. Nobody hits him by hand unless they must. Again.","calm"]]];
