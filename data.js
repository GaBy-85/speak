/* Verbos: [es, base, pasado, irregular, [en,es] presente, pasado, futuro] */
const V=(es,base,past,irr,a,b,c)=>({es,base,past,irr:!!irr,f:[a,b,c]});
const VERBS=[
V("parar","stop","stopped",0,["I stop cars at this junction.","Paro coches en este cruce."],["I stopped a red car.","Paré un coche rojo."],["I'll stop that van.","Pararé esa furgoneta."]),
V("conducir","drive","drove",1,["I drive to work.","Voy en coche al trabajo."],["He drove too fast.","Él conducía demasiado rápido."],["I'll drive you home.","Te llevaré a casa en coche."]),
V("ir","go","went",1,["I go to the gym.","Voy al gimnasio."],["We went to the beach.","Fuimos a la playa."],["I'll go with you.","Iré contigo."]),
V("venir","come","came",1,["They come every summer.","Vienen todos los veranos."],["She came by bus.","Ella vino en autobús."],["I'll come tomorrow.","Vendré mañana."]),
V("ver","see","saw",1,["I see the problem.","Veo el problema."],["I saw the accident.","Vi el accidente."],["I'll see you later.","Te veré luego."]),
V("mirar","look","looked",0,["I always look both ways.","Siempre miro a los dos lados."],["I looked at the photo.","Miré la foto."],["I'll look at your papers.","Miraré sus papeles."]),
V("decir","say","said",1,["People say it's expensive.","La gente dice que es caro."],["He said sorry.","Él pidió perdón."],["What will you say?","¿Qué dirás?"]),
V("contar, decirle a alguien","tell","told",1,["I tell my kids stories.","Les cuento cuentos a mis hijos."],["I told him the truth.","Le dije la verdad."],["I'll tell you tonight.","Te lo contaré esta noche."]),
V("dar","give","gave",1,["I give directions every day.","Doy indicaciones todos los días."],["She gave me her number.","Ella me dio su número."],["I'll give you a receipt.","Le daré un recibo."]),
V("coger, tomar","take","took",1,["I take the first exit.","Cojo la primera salida."],["I took a photo.","Hice una foto."],["It'll take ten minutes.","Tardará diez minutos."]),
V("conseguir, recibir","get","got",1,["I get many emails.","Recibo muchos correos."],["I got your message.","Recibí tu mensaje."],["You'll get a letter.","Recibirá una carta."]),
V("hacer (fabricar)","make","made",1,["I make coffee at seven.","Hago café a las siete."],["You made a mistake.","Cometiste un error."],["I'll make a phone call.","Haré una llamada."]),
V("hacer (actividad)","do","did",1,["I do sport every week.","Hago deporte cada semana."],["He did a great job.","Hizo un gran trabajo."],["I'll do it now.","Lo haré ahora."]),
V("aparcar","park","parked",0,["I park near the station.","Aparco cerca de la comisaría."],["You parked on the crossing.","Aparcó en el paso de peatones."],["I'll park over there.","Aparcaré allí."]),
V("pagar","pay","paid",1,["I pay by card.","Pago con tarjeta."],["She paid the fine.","Ella pagó la multa."],["You'll pay online.","Pagará por internet."]),
V("enviar","send","sent",1,["I send reports by email.","Envío informes por correo."],["I sent you the link.","Le envié el enlace."],["I'll send it today.","Lo enviaré hoy."]),
V("llamar","call","called",0,["I call my wife at lunch.","Llamo a mi mujer a la hora de comer."],["Somebody called the police.","Alguien llamó a la policía."],["I'll call an ambulance.","Llamaré a una ambulancia."]),
V("ayudar","help","helped",0,["I help tourists.","Ayudo a los turistas."],["He helped me a lot.","Me ayudó mucho."],["I'll help you.","Le ayudaré."]),
V("necesitar","need","needed",0,["I need your driving licence.","Necesito su carné de conducir."],["We needed more time.","Necesitábamos más tiempo."],["You'll need your passport.","Necesitará su pasaporte."]),
V("perder","lose","lost",1,["I always lose my keys.","Siempre pierdo las llaves."],["I lost my wallet.","Perdí la cartera."],["You'll lose points.","Perderá puntos."]),
V("encontrar","find","found",1,["I often find lost dogs.","Encuentro perros perdidos a menudo."],["We found your bag.","Encontramos su bolso."],["You'll find it on the left.","Lo encontrará a la izquierda."]),
V("dejar (algo en un sitio)","leave","left",1,["I leave home early.","Salgo de casa temprano."],["He left the car there.","Dejó el coche allí."],["I'll leave at three.","Me iré a las tres."]),
V("esperar (aguardar)","wait","waited",0,["I wait in the car.","Espero en el coche."],["We waited for an hour.","Esperamos una hora."],["I'll wait here.","Esperaré aquí."]),
V("preguntar, pedir","ask","asked",0,["I ask a few questions.","Hago unas preguntas."],["She asked for help.","Ella pidió ayuda."],["I'll ask my boss.","Le preguntaré a mi jefe."]),
V("enseñar, mostrar","show","showed",0,["I show them the way.","Les enseño el camino."],["He showed me his licence.","Me enseñó su carné."],["I'll show you on the map.","Se lo enseñaré en el mapa."]),
V("girar","turn","turned",0,["I turn left here.","Giro a la izquierda aquí."],["The lorry turned right.","El camión giró a la derecha."],["You'll turn at the roundabout.","Girará en la rotonda."]),
V("cruzar","cross","crossed",0,["Children cross here.","Los niños cruzan por aquí."],["He crossed on red.","Cruzó en rojo."],["I'll cross with you.","Cruzaré con usted."]),
V("comprar","buy","bought",1,["I buy bread every morning.","Compro pan cada mañana."],["I bought a new phone.","Compré un móvil nuevo."],["I'll buy the tickets.","Compraré las entradas."]),
V("comer","eat","ate",1,["We eat at two.","Comemos a las dos."],["We ate paella.","Comimos paella."],["I'll eat something later.","Comeré algo luego."]),
V("hablar","speak","spoke",1,["I speak a little English.","Hablo un poco de inglés."],["I spoke to your friend.","Hablé con su amigo."],["I'll speak slowly.","Hablaré despacio."])
];
/* Palabras: [en, es, frase, traducción] */
const WORDS=[
["ticket","multa, billete","I got a parking ticket.","Me pusieron una multa de aparcamiento."],
["fine","multa (dinero)","The fine is one hundred euros.","La multa es de cien euros."],
["speed limit","límite de velocidad","What's the speed limit here?","¿Cuál es el límite de velocidad aquí?"],
["seat belt","cinturón","Put on your seat belt, please.","Póngase el cinturón, por favor."],
["roundabout","rotonda","Go straight at the roundabout.","Siga recto en la rotonda."],
["pavement","acera","Don't park on the pavement.","No aparque en la acera."],
["crossing","paso de peatones","Stop before the crossing.","Pare antes del paso de peatones."],
["traffic lights","semáforo","Turn right at the traffic lights.","Gire a la derecha en el semáforo."],
["driving licence","carné de conducir","May I see your driving licence?","¿Me enseña su carné de conducir?"],
["insurance","seguro","Your insurance has expired.","Su seguro ha caducado."],
["receipt","recibo","Here's your receipt.","Aquí tiene su recibo."],
["card reader","datáfono","The card reader isn't working.","El datáfono no funciona."],
["cash","efectivo","I don't take cash.","No acepto efectivo."],
["town hall","ayuntamiento","The town hall opens at nine.","El ayuntamiento abre a las nueve."],
["wallet","cartera","Somebody took my wallet.","Alguien me quitó la cartera."],
["witness","testigo","Is there any witness?","¿Hay algún testigo?"],
["injured","herido","Is anybody injured?","¿Hay alguien herido?"],
["tow truck","grúa","The tow truck is coming.","La grúa está de camino."],
["straight on","todo recto","Keep straight on for one kilometre.","Siga todo recto un kilómetro."],
["nearby","cerca, por aquí","Is there a chemist nearby?","¿Hay una farmacia por aquí?"],
["chemist","farmacia","The chemist is next to the bank.","La farmacia está al lado del banco."],
["next to","al lado de","Park next to the school.","Aparque al lado del colegio."],
["opposite","enfrente de","The café is opposite the church.","La cafetería está enfrente de la iglesia."],
["opening hours","horario","What are your opening hours?","¿Qué horario tienen?"],
["booking","reserva","I have a booking for tonight.","Tengo una reserva para esta noche."],
["bill","cuenta","Could I have the bill, please?","¿Me trae la cuenta, por favor?"],
["change","cambio, vuelta","Keep the change.","Quédese con el cambio."],
["luggage","equipaje","My luggage is missing.","Falta mi equipaje."],
["boarding pass","tarjeta de embarque","Show your boarding pass.","Enseñe su tarjeta de embarque."],
["delay","retraso","There's a two hour delay.","Hay un retraso de dos horas."],
["borrow","pedir prestado","Can I borrow your pen?","¿Me presta su boli?"],
["enough","suficiente","We don't have enough time.","No tenemos suficiente tiempo."],
["instead","en vez de eso","Let's walk instead.","Mejor vamos andando."],
["yet","todavía, ya","I haven't eaten yet.","Todavía no he comido."],
["already","ya","I've already paid.","Ya he pagado."],
["still","todavía, aún","Are you still there?","¿Sigues ahí?"],
["maybe","quizá","Maybe we can go tomorrow.","Quizá podamos ir mañana."],
["however","sin embargo","It's small. However, it's nice.","Es pequeño. Sin embargo, es bonito."],
["although","aunque","Although it rained, we went out.","Aunque llovió, salimos."],
["until","hasta (que)","Wait here until I come back.","Espere aquí hasta que vuelva."]
];
const PICS={"ticket":"🎫","fine":"💶","speed limit":"🚸","seat belt":"💺","roundabout":"🔄","pavement":"🚶","crossing":"🦓","traffic lights":"🚦","driving licence":"🪪","insurance":"🛡️","receipt":"🧾","card reader":"💳","cash":"💵","town hall":"🏛️","wallet":"👛","witness":"👀","injured":"🤕","tow truck":"🛻","straight on":"⬆️","nearby":"📍","chemist":"💊","next to":"↔️","opposite":"⛪","opening hours":"🕘","booking":"📅","bill":"🍽️","change":"🪙","luggage":"🧳","boarding pass":"🎟️","delay":"⏳","borrow":"🖊️","enough":"✅","instead":"🔁","yet":"⏰","already":"👌","still":"📌","maybe":"🤔","however":"⚖️","although":"🌧️","until":"✋"};
/* Situaciones: líneas [lo que te dicen, traducción, lo que quieres decir, respuesta modelo, pista] */
const SCENES=[
{id:"speed",icon:"🚓",t:"Control de velocidad",s:"Paras a un turista que corre demasiado",l:[
["Is there a problem, officer?","¿Hay algún problema, agente?","Iba usted demasiado rápido.","You were driving too fast.","too fast = demasiado rápido"],
["Really? I didn't see any sign.","¿En serio? No vi ninguna señal.","El límite en esta calle es 30.","The speed limit on this street is thirty.","speed limit"],
["I'm very sorry. What happens now?","Lo siento mucho. ¿Y ahora qué?","Necesito su carné y los papeles del coche.","I need your driving licence and the car documents.","I need…"],
["Do I have to pay now?","¿Tengo que pagar ahora?","Sí, tiene que pagar con tarjeta.","Yes, you have to pay by card.","have to · by card"],
["OK. Can I have a receipt?","Vale. ¿Me da un recibo?","Claro, aquí tiene. Conduzca con cuidado.","Of course, here you are. Drive safely.","here you are"]]},
{id:"lost",icon:"🗺️",t:"Turista perdido",s:"Da indicaciones para llegar a la playa",l:[
["Excuse me, I'm lost. How can I get to the beach?","Perdone, me he perdido. ¿Cómo llego a la playa?","Siga recto y gire a la izquierda en la rotonda.","Go straight on and turn left at the roundabout.","straight on · turn left"],
["Is it far to walk?","¿Está lejos andando?","Son unos cinco minutos andando.","It's about five minutes on foot.","on foot = andando"],
["Is it safe to leave my car here?","¿Es seguro dejar el coche aquí?","Sí, puede aparcar aquí.","Yes, you can park here.","You can…"],
["You've been very kind!","¡Ha sido muy amable!","De nada. Disfrute de la playa.","You're welcome. Enjoy the beach!","You're welcome"]]},
{id:"park",icon:"🅿️",t:"Mal aparcado",s:"Un conductor protesta por la multa",l:[
["Hey! Why are you giving me a ticket?","¡Oiga! ¿Por qué me multa?","Ha aparcado en el paso de peatones.","You've parked on the crossing.","You've parked…"],
["I only stopped for two minutes!","¡Solo he parado dos minutos!","Lo entiendo, pero no puede aparcar aquí.","I understand, but you can't park here.","I understand, but…"],
["Where can I park, then?","¿Entonces dónde aparco?","Hay un aparcamiento detrás del ayuntamiento.","There's a car park behind the town hall.","There's… · behind"],
["And how can I pay?","¿Y cómo pago?","Le envío un enlace para pagar por internet.","I'll send you a link to pay online.","I'll send you…"]]},
{id:"crash",icon:"🚑",t:"Accidente leve",s:"Primeras preguntas en un golpe",l:[
["Please help! Somebody hit my car.","¡Ayuda! Me han dado al coche.","Tranquilo. ¿Hay alguien herido?","Stay calm. Is anybody injured?","injured = herido"],
["My neck hurts a little.","Me duele un poco el cuello.","No se mueva. Voy a llamar a una ambulancia.","Don't move. I'll call an ambulance.","Don't… · I'll…"],
["The other driver didn't stop.","El otro conductor no paró.","¿Vio la matrícula?","Did you see the number plate?","Did you see…?"],
["No, but that man saw everything.","No, pero aquel señor lo vio todo.","Bien, hablaré con él.","Good, I'll speak to him.","speak to"]]},
{id:"rest",icon:"🍽️",t:"En el restaurante",s:"De vacaciones, pides tú",l:[
["Good evening. Do you have a booking?","Buenas noches. ¿Tienen reserva?","Sí, una mesa para cuatro.","Yes, a table for four, please.","a table for…"],
["What would you like to drink?","¿Qué quieren beber?","Dos cervezas y dos aguas, por favor.","Two beers and two waters, please.",""],
["Are you ready to order?","¿Van a pedir ya?","Todavía no. ¿Qué nos recomienda?","Not yet. What do you recommend?","not yet · recommend"],
["How was everything?","¿Qué tal todo?","Muy bueno. ¿Me trae la cuenta?","Very good. Could I have the bill, please?","Could I have…?"]]},
{id:"hotel",icon:"🏨",t:"En el hotel",s:"Llegada y un problema",l:[
["Welcome! How can I help you?","¡Bienvenido! ¿En qué puedo ayudarle?","Tengo una reserva para tres noches.","I have a booking for three nights.","booking"],
["Can I see your passport?","¿Me enseña el pasaporte?","Claro, aquí tiene.","Sure, here you are.",""],
["Breakfast is from seven to ten.","El desayuno es de siete a diez.","¿Hay aparcamiento cerca?","Is there a car park nearby?","Is there…? · nearby"],
["Is everything OK with your room?","¿Todo bien con la habitación?","No, el aire acondicionado no funciona.","No, the air conditioning doesn't work.","doesn't work"]]},
{id:"air",icon:"✈️",t:"En el aeropuerto",s:"Facturación y retrasos",l:[
["Where are you flying today?","¿A dónde vuela hoy?","Vuelo a Londres con mi familia.","I'm flying to London with my family.",""],
["How many bags do you have?","¿Cuántas maletas lleva?","Tenemos dos maletas.","We have two suitcases.","suitcase"],
["I'm afraid the flight is delayed.","Me temo que el vuelo va con retraso.","¿Cuánto tiempo tenemos que esperar?","How long do we have to wait?","How long…?"],
["About two hours, sir.","Unas dos horas, señor.","Vale. ¿Dónde podemos comer algo?","OK. Where can we get something to eat?","Where can we…?"]]},
{id:"talk",icon:"☕",t:"Charla informal",s:"Habla de ti con naturalidad",l:[
["So, what do you do?","Bueno, ¿a qué te dedicas?","Trabajo como policía local.","I work as a local police officer.","work as"],
["That sounds interesting! Do you like it?","¡Qué interesante! ¿Te gusta?","Sí, aunque a veces es duro.","Yes, although it's hard sometimes.","although"],
["What did you do last weekend?","¿Qué hiciste el finde pasado?","Fui a la playa y comimos paella.","I went to the beach and we ate paella.","go → went · eat → ate"],
["And any plans for the summer?","¿Algún plan para el verano?","Quizá viajemos al extranjero.","Maybe we'll travel abroad.","maybe · abroad"]]}
];

/* Situaciones de vida diaria */
SCENES.push(
{id:"shop",icon:"🛒",t:"En el supermercado",s:"Buscas algo y pagas",l:[
["Hi there! Can I help you?","¡Hola! ¿Le puedo ayudar?","Sí, estoy buscando la leche.","Yes, I'm looking for the milk.","look for"],
["It's in aisle three, next to the eggs.","Está en el pasillo tres, junto a los huevos.","Gracias. ¿Tienen pan recién hecho?","Thank you. Do you have any fresh bread?","fresh"],
["Yes, at the back. Do you need a bag?","Sí, al fondo. ¿Necesita bolsa?","No, gracias. He traído la mía.","No, thanks. I've brought my own.","my own"],
["That's twelve euros fifty, please.","Son doce euros cincuenta.","¿Puedo pagar con tarjeta?","Can I pay by card?","by card"]]},
{id:"chem",icon:"💊",t:"En la farmacia",s:"Pides algo para un resfriado",l:[
["Good morning. What's the matter?","Buenos días. ¿Qué le pasa?","Tengo dolor de garganta y tos.","I have a sore throat and a cough.","sore throat · cough"],
["How long have you had it?","¿Desde cuándo?","Empezó hace dos días.","It started two days ago.","ago = hace"],
["Do you have a temperature?","¿Tiene fiebre?","No, pero estoy muy cansado.","No, but I'm very tired.","tired"],
["You can try these lozenges.","Puede probar estas pastillas.","Vale. ¿Cuánto cuestan?","OK. How much are they?","how much"]]},
{id:"date",icon:"📞",t:"Pedir cita por teléfono",s:"Llamas para reservar hora",l:[
["Good afternoon, how can I help?","Buenas tardes, ¿en qué puedo ayudar?","Quisiera pedir una cita.","I'd like to make an appointment.","I'd like to…"],
["Is Monday at ten OK?","¿Le va bien el lunes a las diez?","Lo siento, trabajo esa mañana.","Sorry, I'm working that morning.","I'm working"],
["What about Friday afternoon?","¿Y el viernes por la tarde?","Perfecto, me viene bien.","Perfect, that suits me.","suit = venir bien"],
["Great. Can I take your name?","Estupendo. ¿Me dice su nombre?","Claro. ¿Quiere que lo deletree?","Sure. Do you want me to spell it?","spell = deletrear"]]});
/* 5 palabras por situación: [en, es, frase, traducción, icono] */
const LESSONS={
speed:[["sign","señal","Didn't you see the sign?","¿No vio la señal?","🛑"],["speed limit"],["driving licence"],["receipt"],["safely","con cuidado, con seguridad","Please drive safely.","Conduzca con cuidado, por favor.","🛡️"]],
lost:[["lost","perdido","I think we're lost.","Creo que nos hemos perdido.","🧭"],["straight on"],["roundabout"],["on foot","andando","It's quicker on foot.","Se llega antes andando.","🚶"],["safe","seguro","Is this beach safe?","¿Es segura esta playa?","🏖️"]],
park:[["ticket"],["crossing"],["car park","aparcamiento","The car park is full.","El aparcamiento está lleno.","🅿️"],["behind","detrás de","The bank is behind the school.","El banco está detrás del colegio.","↩️"],["link","enlace","I'll send you the link.","Le enviaré el enlace.","🔗"]],
crash:[["injured"],["neck","cuello","My neck hurts.","Me duele el cuello.","🤕"],["ambulance","ambulancia","Please call an ambulance.","Llame a una ambulancia, por favor.","🚑"],["number plate","matrícula","I wrote down the number plate.","Apunté la matrícula.","🔢"],["calm","tranquilo","Please stay calm.","Mantenga la calma, por favor.","😌"]],
rest:[["booking"],["order","pedir (comida)","Can we order now?","¿Podemos pedir ya?","📝"],["recommend","recomendar","What do you recommend?","¿Qué recomienda?","⭐"],["bill"],["ready","listo, preparado","Are you ready to go?","¿Estás listo para irnos?","✅"]],
hotel:[["booking"],["passport","pasaporte","Here is my passport.","Aquí tiene mi pasaporte.","🛂"],["breakfast","desayuno","Is breakfast included?","¿Está incluido el desayuno?","🥐"],["nearby"],["air conditioning","aire acondicionado","The air conditioning is broken.","El aire acondicionado está roto.","❄️"]],
air:[["flight","vuelo","Our flight leaves at six.","Nuestro vuelo sale a las seis.","✈️"],["suitcase","maleta","My suitcase is very heavy.","Mi maleta pesa mucho.","🧳"],["delay"],["how long","cuánto tiempo","How long is the flight?","¿Cuánto dura el vuelo?","⏳"],["bag"]],
talk:[["although"],["weekend","fin de semana","Did you have a good weekend?","¿Has pasado un buen finde?","📅"],["abroad","en el extranjero","Have you ever lived abroad?","¿Has vivido alguna vez en el extranjero?","🌍"],["maybe"],["hard","duro, difícil","It was a hard week.","Ha sido una semana dura.","💪"]],
shop:[["look for","buscar","I'm looking for the exit.","Estoy buscando la salida.","🔎"],["aisle","pasillo","Which aisle is the rice in?","¿En qué pasillo está el arroz?","🛒"],["fresh","fresco","Is this fish fresh?","¿Es fresco este pescado?","🐟"],["bag","bolsa","Can I have a bag, please?","¿Me da una bolsa, por favor?","🛍️"],["by card","con tarjeta","I always pay by card.","Siempre pago con tarjeta.","💳"]],
chem:[["sore throat","dolor de garganta","I've got a sore throat.","Me duele la garganta.","🤒"],["cough","tos","This cough won't go away.","Esta tos no se me quita.","😷"],["temperature","fiebre, temperatura","The boy has a temperature.","El niño tiene fiebre.","🌡️"],["tired","cansado","I'm too tired to cook.","Estoy demasiado cansado para cocinar.","😴"],["start","empezar","The film starts at nine.","La película empieza a las nueve.","▶️"]],
date:[["appointment","cita","I have an appointment at five.","Tengo cita a las cinco.","🗓️"],["suit","venir bien","Does Tuesday suit you?","¿Le viene bien el martes?","👌"],["spell","deletrear","Can you spell your surname?","¿Puede deletrear su apellido?","🔤"],["afternoon","tarde","See you this afternoon.","Nos vemos esta tarde.","🌇"],["what about","¿qué tal…?","What about Saturday?","¿Qué tal el sábado?","💬"]]
};
Object.values(LESSONS).flat().forEach(([w,es,en,tr,pic])=>{if(es&&!WORDS.some(x=>x[0]===w)){WORDS.push([w,es,en,tr]);PICS[w]=pic}});
const THEMES=[["Trabajo",["speed","lost","park","crash"]],["Viajes",["rest","hotel","air"]],["Vida diaria",["shop","talk","chem","date"]]];
