/* ============================================================
   Lingue: testi dell'app, preghiere e pagina delle Promesse.
   "voice" è la lingua della voce; "dir" serve solo alle lingue
   scritte da destra a sinistra. Per aggiungere una lingua
   copia un blocco intero e traducilo: comparirà da sola nel menu.
   ============================================================ */

const LANGUAGES = {
  it: {
    name: "Italiano", voice: "it-IT",
    ui: {
      title: "Coroncina della Divina Misericordia", language: "Lingua", menu: "Menu",
      ask: "Sai come si recita la coroncina?", yes: "Sì", no: "No",
      finished: "Coroncina terminata", end: "Fine",
      mChaplet: "Coroncina", mPromises: "Promesse", mRestart: "Riavvia", mAudio: "Impostazioni audio", mVibration: "Vibrazione",
      bead: "Grano", audioVoice: "Audio (voce)", auto: "Avanzamento automatico", autoNote: "(funziona solo se l'audio è attivo)",
      warning: "Attenzione!", restartAsk: "Vuoi ricominciare?",
      vibOn: "Vibrazione attivata", vibOff: "Vibrazione disattivata", noVoice: "Voce italiana non disponibile"
    },
    prayers: {
      segnoCroce: "Nel nome del Padre, del Figlio e dello Spirito Santo. Amen.",
      padreNostro: "Padre nostro, che sei nei cieli, sia santificato il tuo nome, venga il tuo regno, sia fatta la tua volontà, come in cielo così in terra. Dacci oggi il nostro pane quotidiano, e rimetti a noi i nostri debiti come anche noi li rimettiamo ai nostri debitori, e non abbandonarci alla tentazione, ma liberaci dal male. Amen.",
      aveMaria: "Ave Maria, piena di grazia, il Signore è con te. Tu sei benedetta fra le donne e benedetto è il frutto del tuo seno, Gesù. Santa Maria, Madre di Dio, prega per noi peccatori, adesso e nell'ora della nostra morte. Amen.",
      credo: "Io credo in Dio, Padre onnipotente, creatore del cielo e della terra; e in Gesù Cristo, suo unico Figlio, nostro Signore, il quale fu concepito di Spirito Santo, nacque da Maria Vergine, patì sotto Ponzio Pilato, fu crocifisso, morì e fu sepolto; discese agli inferi; il terzo giorno resuscitò da morte; salì al cielo, siede alla destra di Dio Padre onnipotente; di là verrà a giudicare i vivi e i morti. Credo nello Spirito Santo, la santa Chiesa cattolica, la comunione dei santi, la remissione dei peccati, la risurrezione della carne, la vita eterna. Amen.",
      eternoPadre: "Eterno Padre, Ti offro il Corpo e il Sangue, l'Anima e la Divinità del Tuo dilettissimo Figlio e Signore Nostro Gesù Cristo, in espiazione dei nostri peccati e di quelli del mondo intero.",
      perLaSua: "Per la Sua dolorosa Passione, abbi misericordia di noi e del mondo intero.",
      santoDio: "Santo Dio, Santo Forte, Santo Immortale, abbi pietà di noi e del mondo intero.",
      oSangue: "O Sangue e Acqua, che scaturisti dal Cuore di Gesù come sorgente di misericordia per noi, confido in Te."
    },
    promises: {
      h1: "Le promesse di Gesù a suor Faustina Kowalska",
      p1: "«Chiunque la reciterà, otterrà tanta Misericordia nell'ora della morte. I sacerdoti la consiglieranno ai peccatori come ultima tavola di salvezza; anche se si trattasse del peccatore più incallito se recita questa coroncina una volta sola, otterrà la grazia dalla mia infinita Misericordia». (Diario, 687)",
      p2: "«Quando verrà recitata la coroncina vicino agli agonizzanti, Mi metterò fra il Padre e l'anima agonizzante non come giusto Giudice, ma come Salvatore misericordioso». (Diario, 1541)",
      h2: "L'ora della misericordia",
      p3: "«Alle tre del pomeriggio implora la Mia Misericordia specialmente per i peccatori e sia pure per un breve momento immergiti nella Mia Passione, particolarmente nel Mio abbandono al momento della morte. È un'ora di grande Misericordia per il mondo intero. Ti permetterò di penetrare nella Mia tristezza mortale. In quell'ora non rifiuterò nulla all'anima che Mi prega per la Mia Passione». (Diario, 1320)",
      h3: "L'immagine di Gesù misericordioso",
      p4: "«Prometto che l'anima, che venererà quest'immagine, non perirà. Prometto pure già su questa terra, ma in particolare nell'ora della morte, la vittoria sui nemici. Io stesso la difenderò come Mia propria gloria». (Diario, 48)",
      h4: "La festa della divina misericordia",
      p5: "«Desidero che la Festa della Misericordia sia un rifugio e un asilo per tutte le anime e specialmente per i poveri peccatori. In quel giorno sono aperte le viscere della mia Misericordia; riverserò tutto un mare di grazie sulle anime che si avvicineranno alla sorgente della Mia Misericordia. L'anima che si confessa e comunica otterrà la remissione totale delle colpe e delle pene. In quel giorno sono aperti tutti i canali divini attraverso i quali scorrono le grazie». (Diario, 699)",
      h5: "Diffusione del culto della Misericordia",
      p6: "«Le anime che propagano la devozione alla Mia Misericordia, le proteggo per tutta la vita come una tenera madre il suo bambino neonato e nell'ora della morte non sarò per esse Giudice, ma Salvatore misericordioso». (Diario, 1075)"
    }
  },

  en: {
    name: "English", voice: "en-US",
    ui: {
      title: "Chaplet of Divine Mercy", language: "Language", menu: "Menu",
      ask: "Do you know how to pray the chaplet?", yes: "Yes", no: "No",
      finished: "Chaplet completed", end: "Finish",
      mChaplet: "Chaplet", mPromises: "Promises", mRestart: "Restart", mAudio: "Audio settings", mVibration: "Vibration",
      bead: "Bead", audioVoice: "Audio (voice)", auto: "Advance automatically", autoNote: "(works only when audio is on)",
      warning: "Please note", restartAsk: "Do you want to start again?",
      vibOn: "Vibration on", vibOff: "Vibration off", noVoice: "English voice not available"
    },
    prayers: {
      segnoCroce: "In the name of the Father, and of the Son, and of the Holy Spirit. Amen.",
      padreNostro: "Our Father, who art in heaven, hallowed be thy name; thy kingdom come, thy will be done on earth as it is in heaven. Give us this day our daily bread, and forgive us our trespasses, as we forgive those who trespass against us; and lead us not into temptation, but deliver us from evil. Amen.",
      aveMaria: "Hail Mary, full of grace, the Lord is with thee. Blessed art thou among women, and blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen.",
      credo: "I believe in God, the Father almighty, Creator of heaven and earth, and in Jesus Christ, his only Son, our Lord, who was conceived by the Holy Spirit, born of the Virgin Mary, suffered under Pontius Pilate, was crucified, died and was buried; he descended into hell; on the third day he rose again from the dead; he ascended into heaven, and is seated at the right hand of God the Father almighty; from there he will come to judge the living and the dead. I believe in the Holy Spirit, the holy catholic Church, the communion of saints, the forgiveness of sins, the resurrection of the body, and life everlasting. Amen.",
      eternoPadre: "Eternal Father, I offer You the Body and Blood, Soul and Divinity of Your dearly beloved Son, Our Lord Jesus Christ, in atonement for our sins and those of the whole world.",
      perLaSua: "For the sake of His sorrowful Passion, have mercy on us and on the whole world.",
      santoDio: "Holy God, Holy Mighty One, Holy Immortal One, have mercy on us and on the whole world.",
      oSangue: "O Blood and Water, which gushed forth from the Heart of Jesus as a fount of mercy for us, I trust in You."
    },
    promises: {
      h1: "The promises of Jesus to Sister Faustina Kowalska",
      p1: "“Whoever prays it will obtain great Mercy at the hour of death. Priests will recommend it to sinners as the last plank of salvation; even the most hardened sinner, by praying this chaplet just once, will obtain grace from My infinite Mercy.” (Diary, 687)",
      p2: "“When the chaplet is prayed beside the dying, I will place Myself between the Father and the dying soul, not as a just Judge but as a merciful Saviour.” (Diary, 1541)",
      h2: "The hour of mercy",
      p3: "“At three in the afternoon implore My Mercy, especially for sinners, and even for a brief moment immerse yourself in My Passion, above all in My abandonment at the moment of death. It is an hour of great Mercy for the whole world. I will let you enter into My mortal sorrow. In that hour I will refuse nothing to the soul that asks Me by My Passion.” (Diary, 1320)",
      h3: "The image of the merciful Jesus",
      p4: "“I promise that the soul that venerates this image will not perish. I also promise victory over its enemies already here on earth, but especially at the hour of death. I Myself will defend it as My own glory.” (Diary, 48)",
      h4: "The feast of Divine Mercy",
      p5: "“I desire the Feast of Mercy to be a refuge and a shelter for all souls, and especially for poor sinners. On that day the depths of My Mercy are open; I will pour out a whole sea of graces on the souls that draw near to the source of My Mercy. The soul that goes to confession and receives Communion will obtain full remission of sins and punishment. On that day all the divine channels through which graces flow are open.” (Diary, 699)",
      h5: "Spreading the devotion to Mercy",
      p6: "“Souls that spread devotion to My Mercy I protect all their lives, as a tender mother protects her newborn child, and at the hour of death I will not be their Judge but their merciful Saviour.” (Diary, 1075)"
    }
  },

  es: {
    name: "Español", voice: "es-ES",
    ui: {
      title: "Coronilla de la Divina Misericordia", language: "Idioma", menu: "Menú",
      ask: "¿Sabes cómo se reza la coronilla?", yes: "Sí", no: "No",
      finished: "Coronilla terminada", end: "Fin",
      mChaplet: "Coronilla", mPromises: "Promesas", mRestart: "Reiniciar", mAudio: "Ajustes de audio", mVibration: "Vibración",
      bead: "Cuenta", audioVoice: "Audio (voz)", auto: "Avance automático", autoNote: "(solo funciona con el audio activado)",
      warning: "¡Atención!", restartAsk: "¿Quieres empezar de nuevo?",
      vibOn: "Vibración activada", vibOff: "Vibración desactivada", noVoice: "Voz española no disponible"
    },
    prayers: {
      segnoCroce: "En el nombre del Padre, y del Hijo, y del Espíritu Santo. Amén.",
      padreNostro: "Padre nuestro, que estás en el cielo, santificado sea tu nombre; venga a nosotros tu reino; hágase tu voluntad en la tierra como en el cielo. Danos hoy nuestro pan de cada día; perdona nuestras ofensas, como también nosotros perdonamos a los que nos ofenden; no nos dejes caer en la tentación, y líbranos del mal. Amén.",
      aveMaria: "Dios te salve, María, llena eres de gracia, el Señor es contigo. Bendita tú eres entre todas las mujeres, y bendito es el fruto de tu vientre, Jesús. Santa María, Madre de Dios, ruega por nosotros, pecadores, ahora y en la hora de nuestra muerte. Amén.",
      credo: "Creo en Dios, Padre todopoderoso, Creador del cielo y de la tierra. Creo en Jesucristo, su único Hijo, nuestro Señor, que fue concebido por obra y gracia del Espíritu Santo, nació de santa María Virgen, padeció bajo el poder de Poncio Pilato, fue crucificado, muerto y sepultado, descendió a los infiernos, al tercer día resucitó de entre los muertos, subió a los cielos y está sentado a la derecha de Dios, Padre todopoderoso. Desde allí ha de venir a juzgar a vivos y muertos. Creo en el Espíritu Santo, la santa Iglesia católica, la comunión de los santos, el perdón de los pecados, la resurrección de la carne y la vida eterna. Amén.",
      eternoPadre: "Padre Eterno, te ofrezco el Cuerpo y la Sangre, el Alma y la Divinidad de tu amadísimo Hijo, nuestro Señor Jesucristo, como propiciación de nuestros pecados y los del mundo entero.",
      perLaSua: "Por su dolorosa Pasión, ten misericordia de nosotros y del mundo entero.",
      santoDio: "Santo Dios, Santo Fuerte, Santo Inmortal, ten piedad de nosotros y del mundo entero.",
      oSangue: "Oh Sangre y Agua, que brotaste del Corazón de Jesús como una fuente de misericordia para nosotros, en ti confío."
    },
    promises: {
      h1: "Las promesas de Jesús a sor Faustina Kowalska",
      p1: "«Quien la rece obtendrá gran Misericordia en la hora de la muerte. Los sacerdotes la recomendarán a los pecadores como última tabla de salvación; aunque se trate del pecador más endurecido, si reza esta coronilla una sola vez, obtendrá la gracia de Mi infinita Misericordia». (Diario, 687)",
      p2: "«Cuando se rece la coronilla junto a los agonizantes, Me pondré entre el Padre y el alma agonizante, no como Juez justo, sino como Salvador misericordioso». (Diario, 1541)",
      h2: "La hora de la misericordia",
      p3: "«A las tres de la tarde implora Mi Misericordia, especialmente por los pecadores, y aunque sea por un breve momento sumérgete en Mi Pasión, sobre todo en Mi abandono en el momento de la muerte. Es una hora de gran Misericordia para el mundo entero. Te permitiré penetrar en Mi tristeza mortal. En esa hora no negaré nada al alma que Me lo pida por Mi Pasión». (Diario, 1320)",
      h3: "La imagen de Jesús misericordioso",
      p4: "«Prometo que el alma que venere esta imagen no perecerá. Prometo también, ya en esta tierra y en particular en la hora de la muerte, la victoria sobre los enemigos. Yo mismo la defenderé como Mi propia gloria». (Diario, 48)",
      h4: "La fiesta de la Divina Misericordia",
      p5: "«Deseo que la Fiesta de la Misericordia sea refugio y amparo para todas las almas, y especialmente para los pobres pecadores. En ese día están abiertas las entrañas de Mi Misericordia; derramaré todo un mar de gracias sobre las almas que se acerquen al manantial de Mi Misericordia. El alma que se confiese y comulgue obtendrá el perdón total de las culpas y de las penas. En ese día están abiertos todos los canales divinos por los que fluyen las gracias». (Diario, 699)",
      h5: "Difusión del culto a la Misericordia",
      p6: "«A las almas que propagan la devoción a Mi Misericordia las protejo durante toda su vida, como una madre tierna a su niño recién nacido, y en la hora de la muerte no seré para ellas Juez, sino Salvador misericordioso». (Diario, 1075)"
    }
  },

  fr: {
    name: "Français", voice: "fr-FR",
    ui: {
      title: "Chapelet de la Divine Miséricorde", language: "Langue", menu: "Menu",
      ask: "Savez-vous réciter le chapelet ?", yes: "Oui", no: "Non",
      finished: "Chapelet terminé", end: "Fin",
      mChaplet: "Chapelet", mPromises: "Promesses", mRestart: "Recommencer", mAudio: "Réglages audio", mVibration: "Vibration",
      bead: "Grain", audioVoice: "Audio (voix)", auto: "Avance automatique", autoNote: "(seulement si l'audio est activé)",
      warning: "Attention !", restartAsk: "Voulez-vous recommencer ?",
      vibOn: "Vibration activée", vibOff: "Vibration désactivée", noVoice: "Voix française non disponible"
    },
    prayers: {
      segnoCroce: "Au nom du Père, et du Fils, et du Saint-Esprit. Amen.",
      padreNostro: "Notre Père, qui es aux cieux, que ton nom soit sanctifié, que ton règne vienne, que ta volonté soit faite sur la terre comme au ciel. Donne-nous aujourd'hui notre pain de ce jour. Pardonne-nous nos offenses, comme nous pardonnons aussi à ceux qui nous ont offensés. Et ne nous laisse pas entrer en tentation, mais délivre-nous du Mal. Amen.",
      aveMaria: "Je vous salue, Marie, pleine de grâce ; le Seigneur est avec vous. Vous êtes bénie entre toutes les femmes, et Jésus, le fruit de vos entrailles, est béni. Sainte Marie, Mère de Dieu, priez pour nous, pauvres pécheurs, maintenant et à l'heure de notre mort. Amen.",
      credo: "Je crois en Dieu, le Père tout-puissant, Créateur du ciel et de la terre. Et en Jésus-Christ, son Fils unique, notre Seigneur, qui a été conçu du Saint-Esprit, est né de la Vierge Marie, a souffert sous Ponce Pilate, a été crucifié, est mort et a été enseveli, est descendu aux enfers, le troisième jour est ressuscité des morts, est monté aux cieux, est assis à la droite de Dieu le Père tout-puissant, d'où il viendra juger les vivants et les morts. Je crois en l'Esprit Saint, à la sainte Église catholique, à la communion des saints, à la rémission des péchés, à la résurrection de la chair, à la vie éternelle. Amen.",
      eternoPadre: "Père Éternel, je T'offre le Corps et le Sang, l'Âme et la Divinité de Ton Fils bien-aimé, Notre Seigneur Jésus-Christ, en réparation de nos péchés et de ceux du monde entier.",
      perLaSua: "Par Sa douloureuse Passion, sois miséricordieux pour nous et pour le monde entier.",
      santoDio: "Dieu Saint, Dieu Fort, Dieu Éternel, prends pitié de nous et du monde entier.",
      oSangue: "Ô Sang et Eau, qui avez jailli du Cœur de Jésus comme source de miséricorde pour nous, j'ai confiance en Vous."
    },
    promises: {
      h1: "Les promesses de Jésus à sœur Faustine Kowalska",
      p1: "« Quiconque le récitera obtiendra une grande Miséricorde à l'heure de la mort. Les prêtres le conseilleront aux pécheurs comme dernière planche de salut ; même le pécheur le plus endurci, s'il récite ce chapelet une seule fois, obtiendra la grâce de Mon infinie Miséricorde. » (Journal, 687)",
      p2: "« Quand le chapelet sera récité auprès des agonisants, Je Me tiendrai entre le Père et l'âme agonisante, non comme un juste Juge, mais comme le Sauveur miséricordieux. » (Journal, 1541)",
      h2: "L'heure de la miséricorde",
      p3: "« À trois heures de l'après-midi, implore Ma Miséricorde, surtout pour les pécheurs, et, ne serait-ce qu'un bref moment, plonge-toi dans Ma Passion, en particulier dans Mon abandon au moment de la mort. C'est une heure de grande Miséricorde pour le monde entier. Je te permettrai de pénétrer dans Ma tristesse mortelle. À cette heure-là, Je ne refuserai rien à l'âme qui Me prie par Ma Passion. » (Journal, 1320)",
      h3: "L'image de Jésus miséricordieux",
      p4: "« Je promets que l'âme qui vénérera cette image ne périra pas. Je promets aussi, dès cette terre, mais en particulier à l'heure de la mort, la victoire sur les ennemis. Moi-même, Je la défendrai comme Ma propre gloire. » (Journal, 48)",
      h4: "La fête de la Divine Miséricorde",
      p5: "« Je désire que la Fête de la Miséricorde soit un refuge et un abri pour toutes les âmes, et spécialement pour les pauvres pécheurs. Ce jour-là, les entrailles de Ma Miséricorde sont ouvertes ; Je répandrai tout un océan de grâces sur les âmes qui s'approcheront de la source de Ma Miséricorde. L'âme qui se confessera et communiera obtiendra la rémission complète des fautes et des peines. Ce jour-là sont ouvertes toutes les voies divines par lesquelles s'écoulent les grâces. » (Journal, 699)",
      h5: "Propager le culte de la Miséricorde",
      p6: "« Les âmes qui propagent la dévotion à Ma Miséricorde, Je les protège toute leur vie comme une tendre mère son nouveau-né, et à l'heure de la mort Je ne serai pas pour elles un Juge, mais le Sauveur miséricordieux. » (Journal, 1075)"
    }
  },

  de: {
    name: "Deutsch", voice: "de-DE",
    ui: {
      title: "Barmherzigkeitsrosenkranz", language: "Sprache", menu: "Menü",
      ask: "Weißt du, wie man den Rosenkranz betet?", yes: "Ja", no: "Nein",
      finished: "Rosenkranz beendet", end: "Fertig",
      mChaplet: "Rosenkranz", mPromises: "Verheißungen", mRestart: "Neu beginnen", mAudio: "Audioeinstellungen", mVibration: "Vibration",
      bead: "Perle", audioVoice: "Audio (Stimme)", auto: "Automatisch weiter", autoNote: "(nur bei eingeschaltetem Audio)",
      warning: "Achtung!", restartAsk: "Möchtest du neu beginnen?",
      vibOn: "Vibration eingeschaltet", vibOff: "Vibration ausgeschaltet", noVoice: "Deutsche Stimme nicht verfügbar"
    },
    prayers: {
      segnoCroce: "Im Namen des Vaters und des Sohnes und des Heiligen Geistes. Amen.",
      padreNostro: "Vater unser im Himmel, geheiligt werde dein Name. Dein Reich komme. Dein Wille geschehe, wie im Himmel so auf Erden. Unser tägliches Brot gib uns heute. Und vergib uns unsere Schuld, wie auch wir vergeben unsern Schuldigern. Und führe uns nicht in Versuchung, sondern erlöse uns von dem Bösen. Amen.",
      aveMaria: "Gegrüßet seist du, Maria, voll der Gnade, der Herr ist mit dir. Du bist gebenedeit unter den Frauen, und gebenedeit ist die Frucht deines Leibes, Jesus. Heilige Maria, Mutter Gottes, bitte für uns Sünder jetzt und in der Stunde unseres Todes. Amen.",
      credo: "Ich glaube an Gott, den Vater, den Allmächtigen, den Schöpfer des Himmels und der Erde, und an Jesus Christus, seinen eingeborenen Sohn, unsern Herrn, empfangen durch den Heiligen Geist, geboren von der Jungfrau Maria, gelitten unter Pontius Pilatus, gekreuzigt, gestorben und begraben, hinabgestiegen in das Reich des Todes, am dritten Tage auferstanden von den Toten, aufgefahren in den Himmel; er sitzt zur Rechten Gottes, des allmächtigen Vaters; von dort wird er kommen, zu richten die Lebenden und die Toten. Ich glaube an den Heiligen Geist, die heilige katholische Kirche, Gemeinschaft der Heiligen, Vergebung der Sünden, Auferstehung der Toten und das ewige Leben. Amen.",
      eternoPadre: "Ewiger Vater, ich opfere Dir auf den Leib und das Blut, die Seele und die Gottheit Deines über alles geliebten Sohnes, unseres Herrn Jesus Christus, zur Sühne für unsere Sünden und die Sünden der ganzen Welt.",
      perLaSua: "Durch Sein schmerzhaftes Leiden hab Erbarmen mit uns und mit der ganzen Welt.",
      santoDio: "Heiliger Gott, heiliger starker Gott, heiliger unsterblicher Gott, hab Erbarmen mit uns und mit der ganzen Welt.",
      oSangue: "O Blut und Wasser, aus dem Herzen Jesu als Quelle der Barmherzigkeit für uns entströmt, ich vertraue auf Dich."
    },
    promises: {
      h1: "Die Verheißungen Jesu an Schwester Faustina Kowalska",
      p1: "„Wer ihn betet, wird in der Todesstunde große Barmherzigkeit erlangen. Die Priester werden ihn den Sündern als letzten Rettungsanker empfehlen; selbst der verstockteste Sünder wird, wenn er diesen Rosenkranz nur ein einziges Mal betet, die Gnade Meiner unendlichen Barmherzigkeit erlangen.“ (Tagebuch, 687)",
      p2: "„Wenn der Rosenkranz bei Sterbenden gebetet wird, werde Ich Mich zwischen den Vater und die sterbende Seele stellen, nicht als gerechter Richter, sondern als barmherziger Erlöser.“ (Tagebuch, 1541)",
      h2: "Die Stunde der Barmherzigkeit",
      p3: "„Um drei Uhr nachmittags flehe Meine Barmherzigkeit an, besonders für die Sünder, und versenke dich, sei es auch nur für einen kurzen Augenblick, in Mein Leiden, vor allem in Meine Verlassenheit im Augenblick des Todes. Es ist eine Stunde großer Barmherzigkeit für die ganze Welt. Ich werde dich in Meine Todestraurigkeit eindringen lassen. In dieser Stunde werde Ich der Seele nichts verweigern, die Mich um Meines Leidens willen bittet.“ (Tagebuch, 1320)",
      h3: "Das Bild des barmherzigen Jesus",
      p4: "„Ich verspreche, dass die Seele, die dieses Bild verehrt, nicht verloren geht. Ich verspreche auch schon hier auf Erden, besonders aber in der Todesstunde, den Sieg über die Feinde. Ich selbst werde sie verteidigen wie Meine eigene Ehre.“ (Tagebuch, 48)",
      h4: "Das Fest der Göttlichen Barmherzigkeit",
      p5: "„Ich wünsche, dass das Fest der Barmherzigkeit Zuflucht und Obdach für alle Seelen sei, besonders für die armen Sünder. An diesem Tag steht das Innerste Meiner Barmherzigkeit offen; Ich werde ein ganzes Meer von Gnaden über die Seelen ausgießen, die sich der Quelle Meiner Barmherzigkeit nähern. Die Seele, die beichtet und kommuniziert, erhält den vollständigen Nachlass der Schuld und der Strafen. An diesem Tag sind alle göttlichen Kanäle geöffnet, durch die die Gnaden fließen.“ (Tagebuch, 699)",
      h5: "Die Verbreitung der Verehrung der Barmherzigkeit",
      p6: "„Die Seelen, die die Verehrung Meiner Barmherzigkeit verbreiten, beschütze Ich ihr ganzes Leben lang wie eine zärtliche Mutter ihr neugeborenes Kind, und in der Todesstunde werde Ich für sie nicht Richter, sondern barmherziger Erlöser sein.“ (Tagebuch, 1075)"
    }
  },

  pt: {
    name: "Português", voice: "pt-BR",
    ui: {
      title: "Terço da Divina Misericórdia", language: "Idioma", menu: "Menu",
      ask: "Você sabe como se reza o terço?", yes: "Sim", no: "Não",
      finished: "Terço concluído", end: "Fim",
      mChaplet: "Terço", mPromises: "Promessas", mRestart: "Reiniciar", mAudio: "Configurações de áudio", mVibration: "Vibração",
      bead: "Conta", audioVoice: "Áudio (voz)", auto: "Avanço automático", autoNote: "(só funciona com o áudio ativado)",
      warning: "Atenção!", restartAsk: "Quer recomeçar?",
      vibOn: "Vibração ativada", vibOff: "Vibração desativada", noVoice: "Voz portuguesa não disponível"
    },
    prayers: {
      segnoCroce: "Em nome do Pai, e do Filho, e do Espírito Santo. Amém.",
      padreNostro: "Pai nosso, que estais nos céus, santificado seja o vosso nome; venha a nós o vosso reino; seja feita a vossa vontade, assim na terra como no céu. O pão nosso de cada dia nos dai hoje; perdoai-nos as nossas ofensas, assim como nós perdoamos a quem nos tem ofendido; e não nos deixeis cair em tentação, mas livrai-nos do mal. Amém.",
      aveMaria: "Ave Maria, cheia de graça, o Senhor é convosco. Bendita sois vós entre as mulheres, e bendito é o fruto do vosso ventre, Jesus. Santa Maria, Mãe de Deus, rogai por nós, pecadores, agora e na hora da nossa morte. Amém.",
      credo: "Creio em Deus Pai todo-poderoso, Criador do céu e da terra; e em Jesus Cristo, seu único Filho, nosso Senhor, que foi concebido pelo poder do Espírito Santo, nasceu da Virgem Maria, padeceu sob Pôncio Pilatos, foi crucificado, morto e sepultado, desceu à mansão dos mortos, ressuscitou ao terceiro dia, subiu aos céus, está sentado à direita de Deus Pai todo-poderoso, donde há de vir a julgar os vivos e os mortos. Creio no Espírito Santo, na santa Igreja católica, na comunhão dos santos, na remissão dos pecados, na ressurreição da carne, na vida eterna. Amém.",
      eternoPadre: "Eterno Pai, eu Vos ofereço o Corpo e o Sangue, a Alma e a Divindade de Vosso diletíssimo Filho, Nosso Senhor Jesus Cristo, em expiação dos nossos pecados e dos do mundo inteiro.",
      perLaSua: "Pela Sua dolorosa Paixão, tende misericórdia de nós e do mundo inteiro.",
      santoDio: "Deus Santo, Deus Forte, Deus Imortal, tende piedade de nós e do mundo inteiro.",
      oSangue: "Ó Sangue e Água, que jorrastes do Coração de Jesus como fonte de misericórdia para nós, eu confio em Vós."
    },
    promises: {
      h1: "As promessas de Jesus a Irmã Faustina Kowalska",
      p1: "“Quem o rezar obterá grande Misericórdia na hora da morte. Os sacerdotes o recomendarão aos pecadores como última tábua de salvação; mesmo o pecador mais endurecido, se rezar este terço uma só vez, obterá a graça da Minha infinita Misericórdia.” (Diário, 687)",
      p2: "“Quando o terço for rezado junto aos agonizantes, Eu Me colocarei entre o Pai e a alma agonizante, não como justo Juiz, mas como Salvador misericordioso.” (Diário, 1541)",
      h2: "A hora da misericórdia",
      p3: "“Às três horas da tarde, implora a Minha Misericórdia, especialmente pelos pecadores, e, ainda que por um breve momento, mergulha na Minha Paixão, sobretudo no Meu abandono no momento da morte. É uma hora de grande Misericórdia para o mundo inteiro. Permitirei que penetres na Minha tristeza mortal. Nessa hora nada negarei à alma que Me pedir pela Minha Paixão.” (Diário, 1320)",
      h3: "A imagem de Jesus misericordioso",
      p4: "“Prometo que a alma que venerar esta imagem não perecerá. Prometo também, já nesta terra, mas em particular na hora da morte, a vitória sobre os inimigos. Eu mesmo a defenderei como Minha própria glória.” (Diário, 48)",
      h4: "A festa da Divina Misericórdia",
      p5: "“Desejo que a Festa da Misericórdia seja refúgio e abrigo para todas as almas, e especialmente para os pobres pecadores. Nesse dia estão abertas as entranhas da Minha Misericórdia; derramarei todo um mar de graças sobre as almas que se aproximarem da fonte da Minha Misericórdia. A alma que se confessar e comungar obterá o perdão total das culpas e das penas. Nesse dia estão abertos todos os canais divinos pelos quais fluem as graças.” (Diário, 699)",
      h5: "Difusão do culto da Misericórdia",
      p6: "“As almas que propagam a devoção à Minha Misericórdia, Eu as protejo por toda a vida, como uma terna mãe ao seu filho recém-nascido, e na hora da morte não serei para elas Juiz, mas Salvador misericordioso.” (Diário, 1075)"
    }
  },

  pl: {
    name: "Polski", voice: "pl-PL",
    ui: {
      title: "Koronka do Miłosierdzia Bożego", language: "Język", menu: "Menu",
      ask: "Czy wiesz, jak odmawiać koronkę?", yes: "Tak", no: "Nie",
      finished: "Koronka zakończona", end: "Koniec",
      mChaplet: "Koronka", mPromises: "Obietnice", mRestart: "Od nowa", mAudio: "Ustawienia dźwięku", mVibration: "Wibracje",
      bead: "Paciorek", audioVoice: "Dźwięk (głos)", auto: "Automatyczne przechodzenie", autoNote: "(działa tylko przy włączonym dźwięku)",
      warning: "Uwaga!", restartAsk: "Czy chcesz zacząć od nowa?",
      vibOn: "Wibracje włączone", vibOff: "Wibracje wyłączone", noVoice: "Polski głos jest niedostępny"
    },
    prayers: {
      segnoCroce: "W imię Ojca i Syna, i Ducha Świętego. Amen.",
      padreNostro: "Ojcze nasz, któryś jest w niebie, święć się imię Twoje, przyjdź królestwo Twoje, bądź wola Twoja jako w niebie, tak i na ziemi. Chleba naszego powszedniego daj nam dzisiaj. I odpuść nam nasze winy, jako i my odpuszczamy naszym winowajcom. I nie wódź nas na pokuszenie, ale nas zbaw ode złego. Amen.",
      aveMaria: "Zdrowaś Maryjo, łaski pełna, Pan z Tobą, błogosławionaś Ty między niewiastami i błogosławiony owoc żywota Twojego, Jezus. Święta Maryjo, Matko Boża, módl się za nami grzesznymi, teraz i w godzinę śmierci naszej. Amen.",
      credo: "Wierzę w Boga, Ojca wszechmogącego, Stworzyciela nieba i ziemi, i w Jezusa Chrystusa, Syna Jego Jedynego, Pana naszego, który się począł z Ducha Świętego, narodził się z Maryi Panny, umęczon pod Ponckim Piłatem, ukrzyżowan, umarł i pogrzebion; zstąpił do piekieł; trzeciego dnia zmartwychwstał; wstąpił na niebiosa, siedzi po prawicy Boga, Ojca wszechmogącego; stamtąd przyjdzie sądzić żywych i umarłych. Wierzę w Ducha Świętego, święty Kościół powszechny, świętych obcowanie, grzechów odpuszczenie, ciała zmartwychwstanie, żywot wieczny. Amen.",
      eternoPadre: "Ojcze Przedwieczny, ofiaruję Ci Ciało i Krew, Duszę i Bóstwo najmilszego Syna Twojego, a Pana naszego Jezusa Chrystusa, na przebłaganie za grzechy nasze i całego świata.",
      perLaSua: "Dla Jego bolesnej męki miej miłosierdzie dla nas i całego świata.",
      santoDio: "Święty Boże, Święty Mocny, Święty Nieśmiertelny, zmiłuj się nad nami i nad całym światem.",
      oSangue: "O Krwi i Wodo, któraś wytrysnęła z Serca Jezusowego jako zdrój miłosierdzia dla nas, ufam Tobie."
    },
    promises: {
      h1: "Obietnice Jezusa dane siostrze Faustynie Kowalskiej",
      p1: "„Ktokolwiek będzie ją odmawiał, dostąpi wielkiego Miłosierdzia w godzinę śmierci. Kapłani będą ją polecać grzesznikom jako ostatnią deskę ratunku; nawet najbardziej zatwardziały grzesznik, jeśli choć raz odmówi tę koronkę, dostąpi łaski z Mojego nieskończonego Miłosierdzia”. (Dzienniczek, 687)",
      p2: "„Gdy koronka będzie odmawiana przy konających, stanę między Ojcem a duszą konającą nie jako sprawiedliwy Sędzia, ale jako miłosierny Zbawiciel”. (Dzienniczek, 1541)",
      h2: "Godzina miłosierdzia",
      p3: "„O trzeciej po południu błagaj Mojego Miłosierdzia, szczególnie dla grzeszników, i choćby przez krótką chwilę zagłęb się w Mojej Męce, zwłaszcza w Moim opuszczeniu w chwili śmierci. Jest to godzina wielkiego Miłosierdzia dla całego świata. Pozwolę ci wniknąć w Mój śmiertelny smutek. W tej godzinie nie odmówię niczego duszy, która prosi Mnie przez Moją Mękę”. (Dzienniczek, 1320)",
      h3: "Obraz Jezusa Miłosiernego",
      p4: "„Obiecuję, że dusza, która będzie czcić ten obraz, nie zginie. Obiecuję także już tu na ziemi, a szczególnie w godzinę śmierci, zwycięstwo nad nieprzyjaciółmi. Ja sam będę jej bronił jako swojej chwały”. (Dzienniczek, 48)",
      h4: "Święto Miłosierdzia Bożego",
      p5: "„Pragnę, aby Święto Miłosierdzia było ucieczką i schronieniem dla wszystkich dusz, a szczególnie dla biednych grzeszników. W tym dniu otwarte są wnętrzności Mojego Miłosierdzia; wyleję całe morze łask na dusze, które zbliżą się do źródła Mojego Miłosierdzia. Dusza, która przystąpi do spowiedzi i Komunii Świętej, dostąpi zupełnego odpuszczenia win i kar. W tym dniu otwarte są wszystkie Boże upusty, przez które płyną łaski”. (Dzienniczek, 699)",
      h5: "Szerzenie czci Miłosierdzia",
      p6: "„Dusze, które szerzą cześć Mojego Miłosierdzia, osłaniam przez całe życie jak czuła matka swoje niemowlę, a w godzinę śmierci nie będę dla nich Sędzią, ale miłosiernym Zbawicielem”. (Dzienniczek, 1075)"
    }
  },

  ar: {
    name: "العربية", voice: "ar-SA", dir: "rtl",
    ui: {
      title: "مسبحة الرحمة الإلهية", language: "اللغة", menu: "القائمة",
      ask: "هل تعرف كيف تُتلى المسبحة؟", yes: "نعم", no: "لا",
      finished: "انتهت المسبحة", end: "إنهاء",
      mChaplet: "المسبحة", mPromises: "الوعود", mRestart: "البدء من جديد", mAudio: "إعدادات الصوت", mVibration: "الاهتزاز",
      bead: "حبّة", audioVoice: "الصوت (قراءة)", auto: "التقدّم التلقائي", autoNote: "(يعمل فقط عند تفعيل الصوت)",
      warning: "تنبيه!", restartAsk: "هل تريد البدء من جديد؟",
      vibOn: "تم تفعيل الاهتزاز", vibOff: "تم إيقاف الاهتزاز", noVoice: "الصوت العربي غير متوفّر"
    },
    prayers: {
      segnoCroce: "باسم الآب والابن والروح القدس. آمين.",
      padreNostro: "أبانا الذي في السماوات، ليتقدّس اسمك، ليأتِ ملكوتك، لتكن مشيئتك كما في السماء كذلك على الأرض. أعطنا خبزنا كفاف يومنا، واغفر لنا خطايانا كما نحن نغفر لمن أخطأ إلينا، ولا تدخلنا في التجارب، لكن نجّنا من الشرير. آمين.",
      aveMaria: "السلام عليكِ يا مريم، يا ممتلئة نعمة، الربّ معكِ. مباركة أنتِ في النساء، ومباركة ثمرة بطنكِ، يسوع. يا قديسة مريم، يا والدة الله، صلّي لأجلنا نحن الخطأة، الآن وفي ساعة موتنا. آمين.",
      credo: "أؤمن بالله الآب الضابط الكل، خالق السماء والأرض، وبيسوع المسيح، ابنه الوحيد، ربّنا، الذي حُبل به من الروح القدس، ووُلد من مريم العذراء، وتألّم في عهد بيلاطس البنطي، وصُلب ومات وقُبر، ونزل إلى الجحيم، وقام في اليوم الثالث من بين الأموات، وصعد إلى السماء، وجلس عن يمين الله الآب الضابط الكل، ومن هناك سيأتي ليدين الأحياء والأموات. أؤمن بالروح القدس، وبالكنيسة المقدسة الكاثوليكية، وبشركة القديسين، وبمغفرة الخطايا، وبقيامة الجسد، وبالحياة الأبدية. آمين.",
      eternoPadre: "أيها الآب الأزلي، إني أقدّم لك جسد ودم ونفس وألوهية ابنك الحبيب، ربّنا يسوع المسيح، تكفيراً عن خطايانا وخطايا العالم أجمع.",
      perLaSua: "من أجل آلامه الموجعة، ارحمنا وارحم العالم أجمع.",
      santoDio: "قدّوس الله، قدّوس القوي، قدّوس الذي لا يموت، ارحمنا وارحم العالم أجمع.",
      oSangue: "أيها الدم والماء المتدفّقان من قلب يسوع ينبوعَ رحمةٍ لنا، إني أثق بك."
    },
    promises: {
      h1: "وعود يسوع للأخت فوستينا كوفالسكا",
      p1: "«كلّ من يتلوها ينال رحمة عظيمة في ساعة الموت. سينصح بها الكهنة الخطأة كآخر خشبة خلاص؛ وحتى أكثر الخطأة قساوةً، إن تلا هذه المسبحة مرة واحدة فقط، ينال نعمة من رحمتي اللامتناهية». (اليوميات، 687)",
      p2: "«عندما تُتلى المسبحة بقرب المنازعين، سأقف بين الآب والنفس المنازعة، لا كديّان عادل، بل كمخلّص رحيم». (اليوميات، 1541)",
      h2: "ساعة الرحمة",
      p3: "«في الساعة الثالثة بعد الظهر التمس رحمتي، خصوصاً من أجل الخطأة، واستغرق ولو للحظة قصيرة في آلامي، وبالأخص في وحدتي ساعة الموت. إنها ساعة رحمة عظيمة للعالم أجمع. سأسمح لك بأن تدخل في حزني المميت. في تلك الساعة لن أرفض شيئاً للنفس التي تسألني بحقّ آلامي». (اليوميات، 1320)",
      h3: "صورة يسوع الرحيم",
      p4: "«أعِد بأنّ النفس التي تكرّم هذه الصورة لن تهلك. وأعِد أيضاً بالنصر على الأعداء منذ الآن على هذه الأرض، وخصوصاً في ساعة الموت. أنا نفسي سأدافع عنها كما عن مجدي». (اليوميات، 48)",
      h4: "عيد الرحمة الإلهية",
      p5: "«أرغب في أن يكون عيد الرحمة ملجأً وملاذاً لجميع النفوس، وخصوصاً للخطأة المساكين. في ذلك اليوم تنفتح أعماق رحمتي، وسأفيض بحراً من النِعَم على النفوس التي تقترب من ينبوع رحمتي. والنفس التي تعترف وتتناول القربان تنال الغفران الكامل للخطايا والعقوبات. في ذلك اليوم تنفتح جميع القنوات الإلهية التي تجري فيها النِعَم». (اليوميات، 699)",
      h5: "نشر عبادة الرحمة",
      p6: "«النفوس التي تنشر عبادة رحمتي أحميها طوال حياتها، كما تحمي الأم الحنون طفلها الرضيع، وفي ساعة الموت لن أكون لها ديّاناً، بل مخلّصاً رحيماً». (اليوميات، 1075)"
    }
  }
};
