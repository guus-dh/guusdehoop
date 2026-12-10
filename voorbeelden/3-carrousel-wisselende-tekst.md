---
# VOORBEELD 3: carrousel waarbij de tekst meewisselt met de foto
# (zoals bij "ergens": elke foto heeft een eigen titel en tekst)
#
# Gebruik: zie de uitleg bovenaan 1-alleen-tekst.md.

title: "titel van het project"
categories: [podcast]
cover: projects/naam-van-het-project/cover.jpg
coverPosition: center

# Per foto: image en alt (verplicht), title en text (de tekst bij die foto).
# Let op het inspringen: 2 spaties voor het streepje, 4 spaties voor alt/title/text,
# en 6 spaties voor de regels onder text: |. Geen tabs.
slides:
  - image: projects/naam-van-het-project/foto-1.jpg
    alt: Beschrijving van foto 1
    title: "titel bij foto 1"
    text: |
      Tekst bij foto 1.

      Een lege regel begint ook hier een nieuwe alinea.
  - image: projects/naam-van-het-project/foto-2.jpg
    alt: Beschrijving van foto 2
    title: "titel bij foto 2"
    text: |
      Tekst bij foto 2.
  - image: projects/naam-van-het-project/foto-3.jpg
    alt: Beschrijving van foto 3
    title: "titel bij foto 3"
    text: |
      Tekst bij foto 3.
---
