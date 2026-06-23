/*
 * Données : Recommandations Formalisées d'Experts (RFE)
 * Prévention de la maladie thromboembolique veineuse péri-opératoire
 * Groupe d'Intérêt en Hémostase Péri-opératoire (GIHP) — 2024
 * Actualisation des RFE SFAR 2011. Version 16.5.2024.
 *
 * Source : document fourni par l'utilisateur (RFE GIHP 2024).
 * Cet objet alimente l'interface ; le texte des recommandations est
 * reproduit fidèlement pour usage comme aide-mémoire clinique.
 */

window.RFE = {
  meta: {
    titre: "Prévention de la maladie thromboembolique veineuse péri-opératoire",
    organisme: "Groupe d'Intérêt en Hémostase Péri-opératoire (GIHP)",
    collaboration: "SFAR · SFTH · SFMV — endossée par SFCD, SFPT, INNOVTE",
    annee: "2024",
    version: "Version 16.5.2024 — actualisation des RFE SFAR 2011"
  },

  // Facteurs de risque thromboembolique veineux liés au patient (p.11)
  facteurs: {
    majeurs: [
      "Antécédent(s) personnel(s) d'ETEV",
      "Thrombophilie majeure connue",
      "Cancer actif (traitement au cours des 6 derniers mois)",
      "Obésité de classe III ou plus (IMC ≥ 40 kg/m²)"
    ],
    mineurs: [
      "Âge ≥ 75 ans",
      "Insuffisance cardiaque ou respiratoire, BPCO",
      "Insuffisance rénale sévère (DFG < 30 mL/min/1,73 m² – Cockcroft & Gault)",
      "Maladie inflammatoire chronique (PR, MICI, lupus systémique…)",
      "Traitement hormonal œstrogénique",
      "Grossesse en cours ou post-partum",
      "Obésité de classe I et II (IMC 30 à 40 kg/m²)",
      "Alitement prolongé récent",
      "Déficit neurologique < 1 mois (AVC, lésion médullaire)",
      "Immobilisation orthopédique ou alitement au décours de la chirurgie"
    ],
    regle: "Après une chirurgie à faible risque, la présence d'un facteur de risque MAJEUR ou de PLUSIEURS facteurs mineurs justifie de discuter une thromboprophylaxie par anticoagulants (durée minimale 7 jours)."
  },

  // Légende des grades GRADE
  grades: {
    "1+": { label: "Il est recommandé de faire", type: "fort-pour" },
    "1-": { label: "Il n'est pas recommandé de faire", type: "fort-contre" },
    "2+": { label: "Il est proposé de faire", type: "opt-pour" },
    "2-": { label: "Il est proposé de ne pas faire", type: "opt-contre" },
    "AE": { label: "Avis d'experts", type: "avis" }
  },

  themes: [
    {
      id: "principes",
      titre: "Principes généraux",
      sous: "Protocoles & facteurs de risque patient",
      sections: [
        {
          titre: "Implémentation de protocoles de thromboprophylaxie",
          question: "L'implémentation de protocoles a-t-elle un impact sur les complications thromboemboliques et hémorragiques ?",
          recos: [
            { t: "Il est recommandé d'implémenter localement des protocoles de thromboprophylaxie veineuse pour réduire le risque de complications péri-opératoires. Ces protocoles incluent la déambulation précoce et la thromboprophylaxie pharmacologique et mécanique, dont l'indication, les modalités et la durée dépendent du risque thromboembolique veineux de la chirurgie et du patient, du risque hémorragique et du parcours de soin.", g: "1+", a: "Fort" }
          ]
        },
        {
          titre: "Facteurs de risque liés au patient",
          question: "Les facteurs de risque liés au patient modifient-ils les modalités de thromboprophylaxie ?",
          recos: [
            { t: "Après une chirurgie à faible risque thromboembolique veineux, si le patient présente un facteur de risque majeur ou plusieurs facteurs de risque mineurs, il est proposé de prescrire une thromboprophylaxie par anticoagulants pendant une durée minimale de 7 jours.", g: "2+", a: "Fort" },
            { t: "En cas de notion de thrombophilie majeure sans traitement anticoagulant au long cours, les experts suggèrent de se rapprocher d'un centre spécialisé afin de documenter la thrombophilie et d'évaluer le risque thromboembolique veineux.", g: "AE", a: "Fort" }
          ]
        }
      ]
    },

    {
      id: "ortho",
      titre: "Chirurgie orthopédique",
      sous: "Prothèses, fractures, arthroscopie",
      sections: [
        {
          titre: "PTH, PTG (hors fracture)",
          question: "Prothèse totale de hanche (PTH) hors fracture, prothèse totale de genou (PTG).",
          recos: [
            { t: "Il est recommandé de prescrire une thromboprophylaxie pharmacologique après PTH ou PTG.", g: "1+", a: "Fort" },
            { t: "Il est recommandé que la durée de thromboprophylaxie pharmacologique soit de 35 jours après PTH et 14 jours après PTG.", g: "1+", a: "Fort" },
            { t: "Il est recommandé de prescrire : soit un anticoagulant (AOD, HBPM ou fondaparinux) pendant toute la durée ; soit une thromboprophylaxie séquentielle associant d'abord 5 jours d'anticoagulant puis de l'aspirine pendant 30 jours après PTH ou 9 jours après PTG, si le patient est pris en charge dans un parcours de RAAC réussi et s'il ne présente ni facteur de risque majeur ni plusieurs facteurs mineurs.", g: "1+", a: "Fort" }
          ]
        },
        {
          titre: "Fracture de l'extrémité supérieure du fémur",
          question: "Fracture de l'extrémité supérieure du fémur.",
          recos: [
            { t: "Une thromboprophylaxie par anticoagulant (HBPM ou fondaparinux) est recommandée pendant 4 semaines après la chirurgie.", g: "1+", a: "Fort" },
            { t: "Si la chirurgie est retardée, il est proposé de débuter la thromboprophylaxie en pré-opératoire, en préférant une HBPM et en respectant un délai de 12 h entre la dernière injection d'HBPM et la chirurgie.", g: "2+", a: "Fort" }
          ]
        },
        {
          titre: "Fractures diaphyse fémorale, plateau tibial, rotule, tibia, cheville, rupture du tendon d'Achille",
          question: "Fractures des membres inférieurs hors extrémité supérieure du fémur.",
          recos: [
            { t: "Une thromboprophylaxie par anticoagulant (AOD anti-Xa ou HBPM) est recommandée après chirurgie pour ces fractures ou pour rupture du tendon d'Achille.", g: "1+", a: "Fort" },
            { t: "Il est proposé de préférer un AOD anti-Xa à une HBPM.", g: "2+", a: "Fort" },
            { t: "Si l'intervention est prévue plus de 12 h après l'hospitalisation, une thromboprophylaxie pré-opératoire par HBPM est proposée, en respectant un délai de 12 h entre la dernière injection et la chirurgie.", g: "2+", a: "Fort" },
            { t: "Il est proposé de poursuivre la thromboprophylaxie jusqu'à l'appui plantaire avec déroulé du pied et pour une durée minimale de 7 jours.", g: "2+", a: "Fort" },
            { t: "Il n'est pas recommandé de prescrire de l'aspirine pour la thromboprophylaxie veineuse.", g: "1-", a: "Fort" }
          ]
        },
        {
          titre: "Ligamentoplastie du genou, arthroscopie simple, méniscectomie, chirurgie de l'avant-pied, ablation de matériel",
          question: "Chirurgie orthopédique non majeure des membres inférieurs.",
          recos: [
            { t: "Il est proposé de ne pas prescrire de thromboprophylaxie pharmacologique systématique après ces interventions.", g: "2-", a: "Fort" },
            { t: "Si le patient présente un facteur de risque majeur ou plusieurs facteurs mineurs, une thromboprophylaxie par anticoagulant (AOD anti-Xa ou HBPM) est proposée.", g: "2+", a: "Fort" },
            { t: "Si une thromboprophylaxie pharmacologique est prescrite, les experts proposent une durée minimale de 7 jours.", g: "AE", a: "Fort" }
          ]
        }
      ]
    },

    {
      id: "abdo",
      titre: "Chirurgie abdomino-pelvienne",
      sous: "Carcinologique ou non, gynéco, uro",
      sections: [
        {
          titre: "Chirurgie abdomino-pelvienne (carcinologique ou non)",
          question: "Chirurgie abdomino-pelvienne, dont gynécologie et urologie.",
          recos: [
            { t: "Risque élevé : il est recommandé de prescrire une thromboprophylaxie par HBPM pour une durée de 4 semaines, y compris en cas de chirurgie mini-invasive ou de parcours de réhabilitation accélérée.", g: "1+", a: "Fort" },
            { t: "Risque élevé : il est proposé que le fondaparinux puisse être utilisé en alternative aux HBPM.", g: "2+", a: "Fort" },
            { t: "Risque élevé : il est proposé que les AOD anti-Xa puissent être utilisés en relais des HBPM après reprise du transit.", g: "2+", a: "Fort" },
            { t: "Risque intermédiaire : il est proposé de prescrire une thromboprophylaxie par HBPM pour une durée minimale de 7 jours.", g: "2+", a: "Fort" },
            { t: "Faible risque : il est proposé de ne pas prescrire de thromboprophylaxie systématique. Elle est proposée si le patient présente un facteur de risque majeur ou plusieurs facteurs mineurs, ou en cas de chirurgie prolongée ou de complication post-opératoire.", g: "2-", a: "Fort" }
          ]
        },
        {
          titre: "Chirurgie carcinologique à risque élevé",
          question: "Spécificités de la chirurgie carcinologique abdomino-pelvienne.",
          recos: [
            { t: "Il est recommandé de prescrire une thromboprophylaxie par HBPM pour une durée minimale de 7 jours.", g: "1+", a: "Fort" },
            { t: "Il est proposé de commencer la thromboprophylaxie pharmacologique en post-opératoire.", g: "2+", a: "Fort" },
            { t: "Il est proposé d'utiliser la compression pneumatique intermittente en per- et post-opératoire en cas de très haut risque ou de contre-indication à la thromboprophylaxie pharmacologique.", g: "2+", a: "Fort" }
          ]
        }
      ]
    },

    {
      id: "vasc",
      titre: "Chirurgie vasculaire",
      sous: "Carotide, aorte, membres inférieurs, varices",
      sections: [
        {
          titre: "Chirurgie vasculaire",
          question: "Prévention des complications thromboemboliques et hémorragiques en chirurgie vasculaire.",
          recos: [
            { t: "Chirurgie carotidienne : il est proposé de ne pas prescrire de thromboprophylaxie veineuse systématique.", g: "2-", a: "Fort" },
            { t: "Chirurgie aortique abdominale (ouverte ou endoprothèse) ou revascularisation des membres inférieurs par voie ouverte : il est proposé de prescrire une thromboprophylaxie pharmacologique jusqu'à reprise de la marche.", g: "2+", a: "Fort" },
            { t: "Procédure endovasculaire artérielle (angioplastie et/ou endoprothèse) des membres inférieurs : il est proposé de ne pas prescrire de thromboprophylaxie systématique.", g: "2-", a: "Fort" },
            { t: "Revascularisation artérielle des membres inférieurs éligible à rivaroxaban 2,5 mg ×2/j + aspirine : il est proposé de différer le rivaroxaban à la fin de la thromboprophylaxie par HBPM lorsque celle-ci est indiquée.", g: "2+", a: "Fort" },
            { t: "Les experts proposent de ne pas utiliser de compression pneumatique intermittente en péri-opératoire de revascularisation artérielle des membres inférieurs.", g: "AE", a: "Fort" },
            { t: "Chirurgie ouverte de varices des membres inférieurs (stripping) : il est proposé de réaliser une thromboprophylaxie pharmacologique de courte durée (≤ 7 jours).", g: "2+", a: "Fort" }
          ]
        }
      ]
    },

    {
      id: "modalites",
      titre: "Modalités",
      sous: "Délai, CPI, contention, filtre cave, acide tranexamique",
      sections: [
        {
          titre: "Délai d'introduction",
          question: "Le délai d'initiation a-t-il un impact sur les complications ?",
          recos: [
            { t: "En chirurgie programmée, lorsqu'une thromboprophylaxie pharmacologique est indiquée, il est proposé d'en administrer la première dose en post-opératoire pour réduire le risque hémorragique.", g: "2+", a: "Fort" },
            { t: "Lorsque la thromboprophylaxie est indiquée, il est proposé de la débuter entre la 12ᵉ et la 24ᵉ heure post-opératoire (soit le lendemain matin en chirurgie programmée).", g: "2+", a: "Fort" },
            { t: "En cas de risque élevé lié au patient, les experts proposent de débuter entre la 6ᵉ et la 12ᵉ heure post-opératoire, en commençant par une HBPM quel que soit l'anticoagulant utilisé le lendemain.", g: "AE", a: "Fort" },
            { t: "Chirurgie urgente différée de plus de 12 h : il est proposé de débuter en pré-opératoire par une HBPM, en respectant un délai de 12 h entre la dernière injection et la chirurgie.", g: "2+", a: "Fort" },
            { t: "Il est recommandé de respecter les délais minimaux de sécurité entre la thromboprophylaxie pharmacologique et les procédures d'anesthésie locorégionale neuraxiale.", g: "1+", a: "Fort" }
          ]
        },
        {
          titre: "Compression pneumatique intermittente (CPI)",
          question: "Place de la CPI dans la thromboprophylaxie.",
          recos: [
            { t: "Il est recommandé d'utiliser la CPI si une thromboprophylaxie veineuse est indiquée mais que les anticoagulants sont contre-indiqués.", g: "1+", a: "Fort" },
            { t: "En cas de très haut risque thromboembolique veineux, il est proposé d'associer la CPI en per- et post-opératoire à la thromboprophylaxie pharmacologique.", g: "2+", a: "Fort" },
            { t: "Les experts proposent que l'usage de la CPI ne retarde pas la reprise de la déambulation.", g: "AE", a: "Fort" }
          ]
        },
        {
          titre: "Contentions élastiques graduées",
          question: "Place des bas de contention.",
          recos: [
            { t: "Les contentions élastiques graduées ne sont pas recommandées pour la thromboprophylaxie péri-opératoire, quel que soit le risque thromboembolique veineux.", g: "1-", a: "Fort" }
          ]
        },
        {
          titre: "Filtre cave",
          question: "Place du filtre cave en thromboprophylaxie.",
          recos: [
            { t: "Prophylaxie primaire : il est proposé de ne pas poser de filtre cave pour la thromboprophylaxie péri-opératoire primaire.", g: "2-", a: "Fort" },
            { t: "Prophylaxie secondaire : il est proposé de discuter un filtre cave optionnel en pré-opératoire d'une chirurgie à risque hémorragique devant être réalisée moins d'un mois après une EP et/ou une TVP proximale des membres inférieurs.", g: "2+", a: "Fort" },
            { t: "Il est recommandé de programmer le retrait du filtre cave dès que le traitement anticoagulant curatif a pu être repris sans complication.", g: "1+", a: "Fort" }
          ]
        },
        {
          titre: "Acide tranexamique",
          question: "L'acide tranexamique modifie-t-il la thromboprophylaxie ?",
          recos: [
            { t: "Il est recommandé de ne pas modifier les modalités de thromboprophylaxie en cas d'administration d'acide tranexamique.", g: "1-", a: "Fort" }
          ]
        }
      ]
    },

    {
      id: "populations",
      titre: "Populations particulières",
      sous: "Insuffisance rénale, obésité, enfant, réanimation",
      sections: [
        {
          titre: "Insuffisance rénale sévère et terminale",
          question: "L'insuffisance rénale modifie-t-elle les modalités de thromboprophylaxie ?",
          recos: [
            { t: "Il est recommandé d'adapter les modalités de thromboprophylaxie pharmacologique à la fonction rénale.", g: "1+", a: "Fort" },
            { t: "En cas d'insuffisance rénale sévère, il est proposé d'utiliser les HBPM en première intention plutôt que l'HNF ou les AOD.", g: "2+", a: "Fort" },
            { t: "Selon l'AMM : énoxaparine 2000 UI ×1/j SC si DFG 15–30 mL/min/1,73 m² ; tinzaparine 4500 UI ×1/j SC si DFG > 20 mL/min/1,73 m².", g: "1+", a: "Fort" },
            { t: "Insuffisance rénale terminale (DFG < 15 mL/min/1,73 m²) : il est recommandé d'utiliser la calciparine 5000 UI ×2/j SC, les autres thérapeutiques étant non recommandées.", g: "1+", a: "Fort" }
          ]
        },
        {
          titre: "Patients atteints d'obésité",
          question: "Adaptation des schémas chez le patient obèse.",
          recos: [
            { t: "Obésité de classe I ou II (IMC 30–39 kg/m²) nécessitant une thromboprophylaxie : il est proposé d'utiliser un schéma posologique standard.", g: "2+", a: "Fort" },
            { t: "Obésité de classe III et plus (IMC ≥ 40 kg/m²) : énoxaparine 4000 UI ×2/j SC (ou 6000 UI ×1/j ; 6000 UI ×2/j réservée aux > 150 kg) ; daltéparine 5000 UI ×2/j SC ; tinzaparine 75 UI/kg ×1/j SC ; fondaparinux 5 mg ×1/j SC ; apixaban 2,5 mg ×2/j PO ; rivaroxaban 10 mg ×1/j PO. Très peu d'expérience avec les AOD anti-Xa pour IMC > 50 kg/m² ou poids > 150 kg.", g: "2+", a: "Fort" },
            { t: "Obésité de classe III opérée d'une chirurgie à risque élevé : il est proposé d'associer une CPI à la thromboprophylaxie pharmacologique.", g: "2+", a: "Fort" },
            { t: "Après chirurgie bariatrique : il est proposé de prescrire une thromboprophylaxie post-opératoire par HBPM ou fondaparinux pour une durée minimale de 10 jours.", g: "2+", a: "Fort" },
            { t: "Patients de petit poids : il est proposé d'adapter les schémas posologiques.", g: "2+", a: "Fort" }
          ]
        },
        {
          titre: "Thromboprophylaxie chez l'enfant",
          question: "Spécificités pédiatriques.",
          recos: [
            { t: "À partir de la puberté ou de l'âge de 14 ans, il est proposé que la thromboprophylaxie pharmacologique réponde aux mêmes recommandations que chez l'adulte.", g: "2+", a: "Fort" },
            { t: "Avant la puberté ou 14 ans, les experts suggèrent que la présence de plusieurs facteurs de risque conduise à discuter au cas par cas le bénéfice-risque d'une thromboprophylaxie pharmacologique.", g: "AE", a: "Fort" }
          ]
        },
        {
          titre: "Patients de réanimation",
          question: "Prévention chez le patient de réanimation.",
          recos: [
            { t: "Il est recommandé d'administrer une thromboprophylaxie pharmacologique chez les patients de réanimation pour réduire les complications thromboemboliques veineuses.", g: "1+", a: "Fort" },
            { t: "En l'absence d'insuffisance rénale terminale, il est recommandé de prescrire des HBPM à doses prophylactiques plutôt que de l'HNF.", g: "1+", a: "Fort" },
            { t: "Lors d'une thromboprophylaxie par HBPM, il est proposé de ne pas monitorer l'activité anti-Xa pour adapter les posologies.", g: "2-", a: "Fort" },
            { t: "Il est proposé d'adapter les posologies d'HBPM chez les patients de petit poids, les obèses de classe III et plus, et les insuffisants rénaux sévères.", g: "2+", a: "Fort" },
            { t: "IRC sévère stable (DFG 15–30) : énoxaparine 2000 UI ×1/j SC ; tinzaparine 4500 UI ×1/j SC si DFG > 20 (HBPM en première intention plutôt que HNF).", g: "2+", a: "Fort" },
            { t: "Insuffisance rénale terminale (DFG < 15) : il est recommandé d'utiliser la calciparine 5000 UI ×2/j SC.", g: "1+", a: "Fort" },
            { t: "Il n'est pas recommandé d'associer systématiquement une CPI à une thromboprophylaxie pharmacologique.", g: "1-", a: "Fort" },
            { t: "La CPI est recommandée en cas de contre-indication aux anticoagulants, en particulier en cas de risque hémorragique élevé.", g: "1+", a: "Fort" },
            { t: "Les contentions élastiques graduées ne sont pas recommandées, quel que soit le risque.", g: "1-", a: "Fort" }
          ]
        }
      ]
    },

    {
      id: "surveillance",
      titre: "Surveillance & suites",
      sous: "Anti-Xa, plaquettes/TIH, Doppler, TVP distales",
      sections: [
        {
          titre: "Surveillance du niveau d'anticoagulation",
          question: "Faut-il mesurer le niveau d'anticoagulation ?",
          recos: [
            { t: "Il est proposé de ne pas mesurer l'activité anti-Xa au cours d'une thromboprophylaxie par HBPM.", g: "2-", a: "Fort" },
            { t: "Les experts proposent de ne pas mesurer le niveau d'anticoagulation au cours d'une prophylaxie par AOD, fondaparinux ou HNF.", g: "AE", a: "Fort" },
            { t: "Chez les patients de poids extrêmes et les insuffisants rénaux, il est proposé de ne pas mesurer le niveau d'anticoagulation.", g: "2-", a: "Fort" },
            { t: "En cas d'hémorragie sous thromboprophylaxie par anticoagulant, les experts suggèrent de déterminer le niveau d'anticoagulation pour estimer la contribution de l'anticoagulant et aider à la prise en charge.", g: "AE", a: "Fort" },
            { t: "Les experts suggèrent d'établir une procédure au sein de l'établissement (conditions de prélèvement, valeurs seuils, prise en charge).", g: "AE", a: "Fort" }
          ]
        },
        {
          titre: "Surveillance plaquettaire et risque de TIH",
          question: "Dépistage de la thrombopénie induite par l'héparine.",
          recos: [
            { t: "Il est proposé de surveiller la numération plaquettaire : à l'initiation d'une HBPM puis 1 à 2 fois/semaine entre J4 et J14, puis 1 fois/semaine pendant un mois si poursuivie ; à l'initiation d'une HNF puis 2 à 3 fois/semaine entre J4 et J14, puis 1 fois/semaine pendant un mois ; et en cas de thrombose survenant malgré la thromboprophylaxie par HNF ou HBPM.", g: "2+", a: "Fort" }
          ]
        },
        {
          titre: "Doppler post-opératoire & TVP distales",
          question: "Dépistage et prise en charge des TVP post-opératoires.",
          recos: [
            { t: "Il est recommandé de ne pas faire de dépistage systématique des TVP asymptomatiques post-opératoires.", g: "1-", a: "Fort" },
            { t: "Il est recommandé de ne pas traiter systématiquement les TVP distales isolées post-opératoires par un anticoagulant à dose curative.", g: "1-", a: "Fort" },
            { t: "En cas de TVP distale isolée, il est recommandé d'évaluer le risque d'extension (TVPd bilatérale ou multiple, antécédent de MTEV, cancer actif) et le risque hémorragique pour décider des modalités thérapeutiques.", g: "1+", a: "Fort" },
            { t: "Sans facteur de risque d'extension : il est proposé d'introduire ou poursuivre la thromboprophylaxie pendant 35 jours et de ne pas contrôler l'écho-Doppler.", g: "2+", a: "Fort" },
            { t: "Avec facteurs de risque d'extension et risque hémorragique faible : il est proposé un traitement anticoagulant à dose curative pendant 6 à 12 semaines.", g: "2+", a: "Fort" },
            { t: "Avec facteurs de risque d'extension et risque hémorragique élevé : poursuivre la thromboprophylaxie 6 à 12 semaines, contrôle écho-Doppler possible à J7 ; passage à dose curative si le risque hémorragique devient faible.", g: "AE", a: "Fort" }
          ]
        }
      ]
    }
  ]
};
