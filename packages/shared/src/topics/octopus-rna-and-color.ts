import { defineCoreTopic, svg } from "../define.ts";

export const octopusRnaAndColor = defineCoreTopic({
  slug: "octopus-rna-and-color",
  category: "nature",
  illustrationSvg: svg(
    `<defs><linearGradient id="octopus-rna-and-color-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2F86AD"/><stop offset="1" stop-color="#12374F"/></linearGradient><linearGradient id="octopus-rna-and-color-skin" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8A7F63"/><stop offset=".38" stop-color="#8A7F63"/><stop offset=".62" stop-color="#E8755A"/><stop offset="1" stop-color="#E8755A"/></linearGradient></defs>
     <rect width="320" height="200" fill="url(#octopus-rna-and-color-sea)"/><path d="M60 0 L20 130 H70 L96 0 Z M150 0 L150 110 H190 L180 0 Z" fill="#fff" opacity=".07"/>
     <path d="M0 60 Q14 34 44 40 Q66 14 98 30 Q120 44 116 80 L124 130 H0 Z" fill="#8A7F63"/><path d="M0 92 Q30 70 60 84 Q96 78 112 110 L118 140 H0 Z" fill="#756B52"/>
     <g fill="#A39873"><ellipse cx="42" cy="56" rx="8" ry="6"/><ellipse cx="70" cy="42" rx="6" ry="5"/><ellipse cx="22" cy="76" rx="6" ry="8"/><ellipse cx="84" cy="64" rx="7" ry="5"/><ellipse cx="58" cy="72" rx="5" ry="4"/></g>
     <path d="M0 158 Q80 138 160 156 T320 150 V200 H0 Z" fill="#C9A66B"/><path d="M0 176 Q90 162 180 178 T320 172 V200 H0 Z" fill="#B58F55"/>
     <path d="M22 160 Q10 130 20 110 M22 160 Q32 136 26 118 M22 160 V126" stroke="#2A9D8F" stroke-width="5" fill="none" stroke-linecap="round"/>
     <path d="M120.6 95.9Q111.3 93.4 104.4 91.6Q97.5 89.8 90.2 89.4Q82.9 89 76.9 92.1Q70.8 95.1 66.6 99Q62.4 102.9 59.9 104.6Q57.4 106.3 54.9 105.7Q52.3 105 49.1 102.8Q45.8 100.5 43.9 98.5Q42 96.4 41.8 94.6Q41.6 92.8 42.5 90.2Q43.5 87.5 44.3 86.1Q45.1 84.7 46.1 84.8Q47.1 84.8 49.3 86Q51.6 87.3 53.3 88.2Q55.1 89.2 55.6 88.6L56.9 86.8Q53.8 84 51.4 82.2Q48.9 80.3 45.9 79.8Q42.9 79.3 40.3 81.7Q37.7 84 35.9 87.6Q34.1 91.2 34 95.4Q34 99.6 36.6 103.5Q39.2 107.3 43.3 110.8Q47.5 114.3 53 116Q58.6 117.7 64 115.4Q69.4 113.1 73.8 109.6Q78.2 106.2 81.7 104.6Q85.1 103 89.8 103.8Q94.5 104.6 100.5 106.7Q106.5 108.7 110.9 110.4Z" fill="#C4523F"/><path d="M163.4 110.4Q169.5 108.9 173.6 108Q177.7 107.2 181 107.1Q184.4 106.9 187.2 108Q190 109 193.4 111.2Q196.9 113.3 201 115.6Q205.2 118 210 120.1Q214.7 122.3 219.9 124.5Q225 126.6 230.1 127.9Q235.3 129.2 240.3 129.2Q245.4 129.2 250 128.2Q254.7 127.3 258.1 125.9Q261.5 124.5 262.9 122Q264.2 119.4 263.5 117.2Q262.8 115 262.1 113.8Q261.4 112.5 260.7 112.8L258.6 113.5Q259 116.1 259.2 117.4Q259.4 118.8 258.9 119.2Q258.5 119.5 255.8 120.1Q253.2 120.7 249.1 121.1Q245 121.5 240.9 121.1Q236.7 120.8 232.6 119.2Q228.5 117.7 223.9 115.3Q219.3 112.9 215.1 110.5Q210.8 108 207.2 105.5Q203.7 103 200.1 100.3Q196.6 97.5 192.1 95.3Q187.6 93.1 182.2 92.6Q176.9 92.1 172 92.5Q167.1 93 163.8 93.3Z" fill="#C4523F"/><path d="M122.4 104.6Q113.7 106.8 107.3 108.4Q100.9 110 94.4 112.8Q88 115.7 83.5 120.6Q79 125.5 75.9 130.5Q72.9 135.4 70.4 138.2Q67.8 141 63.9 141.7Q60.1 142.4 55.1 141.8Q50 141.2 45.9 140.1Q41.7 138.9 39.1 137Q36.4 135.1 34.4 132.3Q32.3 129.5 30.8 127.4Q29.3 125.3 28.7 125.6L26.7 126.7Q28.6 131.7 30.3 135.2Q32.1 138.8 35.2 141.9Q38.3 145.1 43.1 147.2Q47.9 149.3 53.8 150.7Q59.8 152 66 151.5Q72.2 151 77.2 147.3Q82.2 143.6 85.8 138.9Q89.5 134.2 92.8 131.3Q96 128.3 100.7 127Q105.3 125.7 111.1 124.9Q116.9 124.2 121.3 123.8Z" fill="#C4523F"/><path d="M154.4 122.8Q161.1 124.8 165.5 126.3Q169.9 127.9 173.3 129.7Q176.8 131.4 179.3 134.4Q181.8 137.5 184.5 142Q187.2 146.5 191 150.5Q194.8 154.5 200 156Q205.1 157.6 210.1 157.5Q215.1 157.3 219.2 156.3Q223.3 155.2 225.9 152.8Q228.4 150.3 229.4 147.4Q230.5 144.5 230.9 142.5Q231.4 140.6 230.7 140.3L228.6 139.4Q226.5 142.7 225.2 144.8Q223.9 146.9 222.3 147.8Q220.7 148.8 217.7 148.9Q214.7 149 210.8 148.5Q206.9 148.1 204 146.8Q201.2 145.5 199.4 142.7Q197.6 139.8 195.5 135.1Q193.5 130.4 190.3 125.5Q187.2 120.6 182.4 117Q177.6 113.5 172.8 111Q168 108.5 164.8 106.9Z" fill="#C4523F"/><path d="M123.2 112.6Q117.4 118.7 113.2 123.1Q108.9 127.5 104.9 132.5Q101 137.6 99.1 142.9Q97.2 148.2 96.6 152.3Q95.9 156.5 95 158.6Q94 160.7 90.4 162.5Q86.7 164.2 81.2 165.4Q75.7 166.6 71.2 166.9Q66.8 167.2 64.1 166.4Q61.5 165.5 59.3 163.8Q57.2 162.1 56.2 161Q55.2 159.9 55.5 159.3Q55.7 158.7 57.6 157.2Q59.6 155.7 61.1 154.5Q62.7 153.3 62.4 152.7L61.3 150.7Q57.5 152.1 54.8 153.5Q52.1 154.8 50.5 157.5Q48.8 160.1 50 163.4Q51.2 166.7 54 169.7Q56.8 172.8 61 174.8Q65.2 176.8 70.9 177.1Q76.6 177.4 83.3 176.6Q89.9 175.8 95.9 173.5Q102 171.3 105.5 166.7Q109.1 162.1 110.5 157.5Q112 152.9 113.5 149.7Q115 146.4 118.3 143.2Q121.6 139.9 126 136.2Q130.3 132.5 133.5 130Z" fill="#E8755A"/><path d="M144.6 126.7Q150.1 131.9 153.7 135.5Q157.3 139.2 159.9 142.3Q162.5 145.5 163.4 148.6Q164.4 151.6 165 156.3Q165.7 160.9 168.6 165.8Q171.5 170.8 177.1 173.5Q182.7 176.3 189.1 177.5Q195.4 178.8 201 178.8Q206.6 178.9 210.8 176.9Q215.1 175 217.8 171.9Q220.6 168.8 221.9 165.5Q223.2 162.3 221.7 159.6Q220.3 156.9 217.8 155.6Q215.3 154.2 213.5 153.5Q211.8 152.7 211.4 153.4L210.2 155.3Q213.1 157.7 214.8 159.1Q216.5 160.6 216.6 161.1Q216.8 161.7 215.7 162.9Q214.7 164.1 212.5 165.9Q210.3 167.7 207.9 168.4Q205.4 169.1 201.3 168.6Q197.2 168 192 166.5Q186.9 164.9 183.7 163.1Q180.5 161.2 180.1 159.3Q179.6 157.3 179.6 153.3Q179.6 149.3 178.6 143.9Q177.5 138.5 174.4 133.4Q171.2 128.2 167.7 123.8Q164.2 119.4 161.8 116.3Z" fill="#E8755A"/><path d="M126.6 118.7Q124.6 126.5 123.1 132.2Q121.5 137.9 120.8 143.9Q120 149.9 121.4 155.1Q122.8 160.3 124.8 163.8Q126.7 167.3 127.4 169Q128.1 170.8 127.1 173Q126.1 175.3 123.7 178.1Q121.3 180.8 119.2 182.5Q117.1 184.1 115.1 184.2Q113.1 184.2 110.2 183.1Q107.4 182 105.2 181.1Q103 180.3 102.5 181.1L101 183.7Q104.9 186.7 108 188.7Q111.1 190.6 115 191.2Q118.9 191.9 123 190.1Q127 188.2 130.7 185.1Q134.5 181.9 137.2 177.6Q139.9 173.2 139.7 168.3Q139.5 163.4 138.1 159.5Q136.7 155.7 136.4 152.9Q136 150.1 137.2 146.2Q138.3 142.3 140.3 137.4Q142.3 132.5 143.9 128.9Z" fill="#E8755A"/><path d="M136.2 123.7Q138.1 131.1 139.3 136.2Q140.5 141.3 141.3 145.6Q142 149.8 141.8 152.6Q141.5 155.4 140.6 158.9Q139.8 162.4 140 166.9Q140.1 171.3 142.4 175.5Q144.7 179.8 148 183.4Q151.2 187 154.9 189.3Q158.5 191.7 162.5 191.6Q166.4 191.4 169.6 189.9Q172.8 188.3 174.8 187.1Q176.8 185.8 176.4 184.9L175.2 182.2Q170.8 183.4 168 184.1Q165.2 184.9 163.3 184.6Q161.5 184.3 159.7 182.4Q157.9 180.4 155.8 177.3Q153.8 174.1 152.8 171.4Q151.9 168.7 152.3 166.9Q152.8 165.1 154.3 162.2Q155.7 159.2 156.8 154.7Q158 150.2 157.9 144.7Q157.7 139.1 157.1 133.5Q156.5 128 156.2 124.1Z" fill="#E8755A"/><g fill="#FFD9C7"><circle cx="72.7" cy="97.9" r="2.2"/><circle cx="57.7" cy="109.2" r="2"/><circle cx="44.2" cy="102.2" r="1.8"/><circle cx="39.7" cy="92.4" r="1.5"/><circle cx="44.6" cy="83.3" r="1.3"/><circle cx="52.1" cy="86.4" r="1.1"/><circle cx="194.9" cy="100.4" r="2.2"/><circle cx="209.4" cy="110.5" r="2"/><circle cx="227.6" cy="119.9" r="1.8"/><circle cx="245.1" cy="123.4" r="1.5"/><circle cx="259.2" cy="120.8" r="1.3"/><circle cx="259.9" cy="115.8" r="1.1"/><circle cx="86.9" cy="132" r="2.1"/><circle cx="71.1" cy="148.5" r="1.8"/><circle cx="48.4" cy="147.3" r="1.6"/><circle cx="33.1" cy="137.9" r="1.3"/><circle cx="184.7" cy="135.7" r="2.1"/><circle cx="196.4" cy="152.2" r="1.8"/><circle cx="215" cy="155.3" r="1.6"/><circle cx="227.3" cy="149.5" r="1.3"/><circle cx="108.3" cy="151.7" r="2.2"/><circle cx="100" cy="168.6" r="2"/><circle cx="76.4" cy="174.7" r="1.8"/><circle cx="57.9" cy="171" r="1.5"/><circle cx="50.4" cy="160.1" r="1.3"/><circle cx="58" cy="153" r="1.1"/><circle cx="168.2" cy="151" r="2.2"/><circle cx="173.7" cy="168.4" r="2"/><circle cx="195.9" cy="176.1" r="1.8"/><circle cx="213.9" cy="173.2" r="1.5"/><circle cx="221.6" cy="162.2" r="1.3"/><circle cx="214.7" cy="155.1" r="1.1"/><circle cx="133.3" cy="156.8" r="2.1"/><circle cx="136.9" cy="172.6" r="1.8"/><circle cx="125.6" cy="186.4" r="1.6"/><circle cx="111.6" cy="189" r="1.3"/><circle cx="145.1" cy="156.4" r="2.1"/><circle cx="143.1" cy="170.7" r="1.8"/><circle cx="152.8" cy="185.3" r="1.6"/><circle cx="166.1" cy="189.8" r="1.3"/></g>
     <path d="M140 128 Q112 126 112 104 Q114 92 106 76 Q92 46 110 24 Q126 6 148 12 Q176 20 176 50 Q176 70 168 84 Q164 94 168 106 Q166 128 140 128 Z" fill="url(#octopus-rna-and-color-skin)"/>
     <g fill="#A39873"><ellipse cx="112" cy="40" rx="7" ry="6"/><ellipse cx="104" cy="58" rx="6" ry="8"/><ellipse cx="120" cy="66" rx="5" ry="4"/><ellipse cx="116" cy="24" rx="5" ry="4"/><ellipse cx="126" cy="48" rx="4" ry="5"/><ellipse cx="110" cy="78" rx="6" ry="5"/><ellipse cx="126" cy="84" rx="4" ry="4"/></g><g fill="#C4523F"><circle cx="152" cy="30" r="4"/><circle cx="162" cy="46" r="3"/><circle cx="148" cy="52" r="3"/><circle cx="158" cy="64" r="2.500"/><circle cx="140" cy="22" r="2.500"/></g>
     <ellipse cx="124" cy="96" rx="10" ry="11" fill="#A39873"/><ellipse cx="156" cy="96" rx="10" ry="11" fill="#F29C80"/><circle cx="125" cy="96" r="7.500" fill="#FFF3D6"/><circle cx="156" cy="96" r="7.500" fill="#FFF3D6"/><path d="M121 96 h8 M152 96 h8" stroke="#1D1D1D" stroke-width="6" stroke-linecap="round"/><g fill="#fff"><circle cx="122" cy="94.500" r="1.500"/><circle cx="153" cy="94.500" r="1.500"/></g><path d="M134 113 Q140 118 147 113" stroke="#7A2E22" stroke-width="2.500" fill="none" stroke-linecap="round"/>
     <path d="M170 66 L206 54" stroke="#F4F1EA" stroke-width="1.600" stroke-dasharray="3 4"/>
     <circle cx="244" cy="56" r="45" fill="#FCE3D2" stroke="#F4F1EA" stroke-width="3"/>
     <g transform="translate(0 -6)"><g stroke="#D98A78" stroke-width="3" stroke-linecap="round"><path d="M218 38 L229 49 M240 38 L231 47 M213 56 L224 53 M245 55 L236 53 M222 70 L228 58"/></g><circle cx="230.500" cy="52" r="5" fill="#7A3B22"/>
     <g stroke="#C4523F" stroke-width="5" stroke-linecap="round"><path d="M268 83.5L274.6 85.9"/><path d="M259.8 92.5L262.7 98.8"/><path d="M247.5 93L245.1 99.6"/><path d="M238.5 84.8L232.2 87.7"/><path d="M238 72.5L231.4 70.1"/><path d="M246.2 63.5L243.3 57.2"/><path d="M258.5 63L260.9 56.4"/><path d="M267.5 71.2L273.8 68.3"/></g><path d="M269.9 84.2 L262.6 86.8 L260.6 94.3 L253.6 91 L246.8 94.9 L244.2 87.6 L236.7 85.6 L240 78.6 L236.1 71.8 L243.4 69.2 L245.4 61.7 L252.4 65 L259.2 61.1 L261.8 68.4 L269.3 70.4 L266 77.4Z" fill="#7A3B22"/><path d="M264.3 82.1 L259.6 84.1 L258.1 88.9 L253.4 87 L248.9 89.3 L246.9 84.6 L242.1 83.1 L244 78.4 L241.7 73.9 L246.4 71.9 L247.9 67.1 L252.6 69 L257.1 66.7 L259.1 71.4 L263.9 72.9 L262 77.6Z" fill="#A5583A"/></g>
     <path d="M222 176Q228.5 179 231.8 180.3Q235 181.5 238.2 182.2Q241.5 182.8 244.8 182.8Q248 182.8 251.2 182.1Q254.5 181.4 257.8 180.2Q261 179 264.2 177.5Q267.5 175.9 270.8 174.4Q274 172.9 277.2 171.7Q280.5 170.5 283.8 169.8Q287 169.2 290.2 169.2Q293.5 169.2 296.8 169.9Q300 170.6 303.2 171.8Q306.5 173.1 309.8 174.6Q313 176.1 316.2 177.6" stroke="#F4F1EA" stroke-width="3" fill="none"/>
     <circle cx="222" cy="176" r="5" fill="#06D6A0"/><circle cx="235" cy="181.5" r="5" fill="#FFD166"/><circle cx="248" cy="182.8" r="5" fill="#4CC9F0"/><circle cx="261" cy="179" r="5" fill="#EF476F"/><circle cx="274" cy="172.9" r="5" fill="#06D6A0"/><circle cx="287" cy="169.2" r="5" fill="#4CC9F0"/><circle cx="300" cy="170.6" r="5" fill="#FFD166"/>
     <g transform="translate(261 179)"><circle r="7.500" fill="#EF476F" stroke="#fff" stroke-width="2"/><g transform="translate(5 -9) rotate(35)"><path d="M0 0 L-4 -9 H4 Z" fill="#F2CC8F"/><path d="M0 0 L-1.500 -3.500 H1.500 Z" fill="#2B2D42"/><rect x="-4" y="-30" width="8" height="21" fill="#FFB703"/><rect x="-4" y="-35" width="8" height="6" rx="2" fill="#EF476F"/></g></g>`,
    "#1B4D6E",
  ),
  content: {
    en: {
      kids: {
        title: "How can an octopus change color and edit its RNA?",
        dek: "Its skin is a living costume, and its cells can tweak messages.",
        body: "An octopus can vanish against a rock by changing color in a blink. Tiny bags of pigment in the skin stretch open or squeeze shut. Other cells bounce light like little mirrors.\n\nOctopuses also do something rare with RNA, the working copy of genetic instructions. They can edit some RNA messages so one gene can make more than one kind of protein. That helps them tune nerves to cold water.",
        keyTakeaways: [
          "Octopus skin has pigment sacs that change color fast.",
          "The animal can match rocks, sand, or coral.",
          "RNA editing lets one gene make different proteins.",
        ],
        didYouKnow: "An octopus can taste with its suckers.",
        quiz: {
          question: "What helps an octopus change color so quickly?",
          choices: [
            "It paints its skin with ink",
            "Pigment sacs in the skin expand and shrink",
            "It grows new scales every hour",
          ],
          correctIndex: 1,
          explanation: "Chromatophores stretch pigment sacs to change the skin's color.",
        },
      },
      explorer: {
        title: "Octopus camouflage and RNA editing",
        dek: "Chromatophores, iridophores, and rewritten nerve proteins.",
        body: "Octopus skin is layered. Chromatophores are elastic pigment organs opened by muscles under nerve control. Iridophores and leucophores reflect light and add shine or whiteness. The brain can drive a new pattern in a fraction of a second, even though octopuses are largely colorblind. Skin may also sense light on its own.\n\nColeoid cephalopods edit RNA more than most animals. An enzyme called ADAR changes adenosine to inosine in messenger RNA. The ribosome often reads inosine as guanosine, so the protein sequence can change without changing the DNA gene.\n\nIn cold-water octopuses, RNA editing retunes potassium channels so nerves still fire properly. The animal rewrites the message after the gene is copied.",
        keyTakeaways: [
          "Chromatophores, iridophores, and leucophores build the skin display.",
          "ADAR enzymes edit RNA letters after transcription.",
          "Edited ion channels help octopus nerves work in the cold.",
        ],
        didYouKnow: "Two-thirds of an octopus's neurons are in its arms, not its central brain.",
        quiz: {
          question: "What does ADAR do in an octopus?",
          choices: [
            "It paints chromatophores",
            "It edits RNA so a protein can change without a DNA mutation",
            "It pumps ink out of the siphon",
          ],
          correctIndex: 1,
          explanation: "ADAR converts adenosine to inosine in RNA, which can recode the protein.",
        },
      },
      adult: {
        title: "Octopus color change and RNA recoding",
        dek: "A neurally controlled skin organ system, plus transcriptome plasticity.",
        body: "Cephalopod camouflage is a motor act. Each chromatophore is a pigment sac ringed by radial muscles. Motor neurons make those muscles contract, which stretches the sac and reveals its color. When the muscles relax, the color hides. Below them, structural reflectors produce iridescence and broadband reflectance. Patterning circuits in the optic lobes and skin generate disruptive, mottled, or uniform displays matched to the background.\n\nSeparately, octopuses, squid, and cuttlefish recode proteins through extensive A-to-I RNA editing. Unlike the sparse editing typical of mammals, cephalopods edit thousands of sites, especially in the nervous system. Edited channels and synapses can shift kinetics without waiting for DNA mutation.\n\nThe tradeoff is evolutionary: heavy RNA editing can constrain genomic change because a DNA mutation might break a carefully tuned editing site. Octopuses appear to have chosen transcript flexibility over rapid DNA evolution in many neural genes.",
        keyTakeaways: [
          "Color change is muscular control of chromatophores plus reflectors.",
          "Cephalopods recode neural proteins through abundant A-to-I editing.",
          "Heavy editing can slow DNA evolution at the same sites.",
        ],
        didYouKnow: "Octopus vulgaris can solve puzzles and learn to open jars.",
        quiz: {
          question: "Why might heavy RNA editing slow DNA evolution?",
          choices: [
            "Editing consumes all the animal's ink",
            "A DNA mutation could disrupt a useful editing site",
            "Edited RNA cannot be translated",
          ],
          correctIndex: 1,
          explanation: "If function depends on an editing site, DNA changes near that site can be costly.",
        },
      },
      deep_dive: {
        title: "Chromatophore circuits and ADAR recoding",
        dek: "Skin photonics, connectomes in the arm, and transcriptome plasticity.",
        body: "A chromatophore organ couples a pigment cytoelastic sac to radial muscle fibers innervated by motor neurons. Expansion is active. Retraction uses the sac's elasticity. Below, iridophore platelets create angle-dependent structural color, while leucophores scatter light diffusely. Pattern generation is hierarchical, from mantle and lobe circuits down to local skin reflexes. Extraocular photoreception in the skin adds a sensory loop that does not require the eyes.\n\nA-to-I editing is catalyzed by ADAR acting on double-stranded RNA. Inosine pairs like guanosine, so codons can change, splice sites can shift, and RNA structure can be tuned. Cephalopod editing is enriched in neural transcripts, including channels whose temperature sensitivity matters in polar water. Comparative work shows editing rates far above those in nautilus or mammals.\n\nThe genomic signature is reduced substitution near edited sites, consistent with selection to preserve editing. The octopus therefore adapts in two tempos: fractions of a second in the skin, and transcript-level retuning across a lifetime, while the DNA sequence stays relatively conserved.",
        keyTakeaways: [
          "Chromatophores are neuromuscular organs stacked above structural reflectors.",
          "ADAR editing recodes neural proteins at rates unusual among animals.",
          "Selection to keep editing sites helps explain slower DNA change in those genes.",
        ],
        didYouKnow: "One potassium-channel site is edited in almost every RNA copy in an Antarctic octopus, but in few copies in a tropical one.",
        quiz: {
          question: "Inosine in edited RNA is usually read as which base?",
          choices: ["Adenosine", "Guanosine", "Thymidine"],
          correctIndex: 1,
          explanation: "The translation machinery typically reads inosine as guanosine.",
        },
      },
    },
    vi: {
      kids: {
        title: "Bạch tuộc đổi màu và sửa RNA bằng cách nào?",
        dek: "Da bạch tuộc như một bộ đồ hóa trang sống, còn tế bào của nó biết sửa lại lời nhắn.",
        body: "Bạch tuộc đổi màu trong chớp mắt, rồi như biến mất bên tảng đá. Trong da nó có những túi màu tí hon, lúc căng ra, lúc co lại. Có những tế bào khác phản chiếu ánh sáng như chiếc gương nhỏ.\n\nBạch tuộc còn làm được một việc hiếm thấy với RNA. RNA là bản sao chỉ dẫn mà tế bào dùng để làm việc. Bạch tuộc sửa vài lời nhắn RNA, nhờ thế một gen tạo ra được hơn một loại protein. Việc đó giúp dây thần kinh của nó hoạt động tốt trong nước lạnh.",
        keyTakeaways: [
          "Nhờ các túi màu trong da, bạch tuộc đổi màu rất nhanh.",
          "Bạch tuộc có thể hòa lẫn vào đá, cát hoặc san hô.",
          "Nhờ sửa RNA, một gen tạo ra được các protein khác nhau.",
        ],
        didYouKnow: "Bạch tuộc nếm được bằng giác hút.",
        quiz: {
          question: "Điều gì giúp bạch tuộc đổi màu nhanh như vậy?",
          choices: [
            "Nó bôi mực lên da",
            "Các túi màu trong da căng ra và co lại",
            "Cứ mỗi giờ nó lại mọc vảy mới",
          ],
          correctIndex: 1,
          explanation: "Tế bào sắc tố làm túi màu căng ra, nhờ vậy da đổi màu.",
        },
      },
      explorer: {
        title: "Bạch tuộc ngụy trang và sửa RNA",
        dek: "Tế bào sắc tố, tế bào phản chiếu ánh sáng và những protein thần kinh được viết lại.",
        body: "Da bạch tuộc có nhiều lớp. Các tế bào sắc tố (chromatophore) giống những túi màu đàn hồi. Khi dây thần kinh ra lệnh, các cơ kéo túi mở ra. Hai loại tế bào khác phản chiếu ánh sáng: iridophore và leucophore, làm da óng ánh hoặc trắng lên. Não có thể tạo hoa văn mới trong chưa đầy một giây, dù bạch tuộc gần như mù màu. Có lẽ da cũng tự cảm nhận được ánh sáng.\n\nBạch tuộc, mực ống và mực nang sửa RNA nhiều hơn hầu hết các loài vật khác. Một enzyme tên là ADAR đổi chữ adenosine trên RNA thông tin thành inosine. Ribosome, bộ máy tạo protein, thường đọc inosine như guanosine. Vì vậy protein có thể thay đổi mà gen trong DNA vẫn giữ nguyên.\n\nỞ bạch tuộc sống trong nước lạnh, việc sửa RNA điều chỉnh các kênh potassium, nhờ đó dây thần kinh vẫn truyền tín hiệu tốt. Gen được chép xong rồi, bạch tuộc mới viết lại lời nhắn.",
        keyTakeaways: [
          "Chromatophore, iridophore và leucophore cùng tạo nên màu sắc trên da.",
          "Enzyme ADAR sửa các chữ trên RNA sau khi gen được chép ra.",
          "Các kênh ion đã được sửa giúp dây thần kinh bạch tuộc làm việc trong nước lạnh.",
        ],
        didYouKnow: "Hai phần ba số tế bào thần kinh của bạch tuộc nằm ở các tay, không phải ở não trung tâm.",
        quiz: {
          question: "ADAR làm gì trong cơ thể bạch tuộc?",
          choices: [
            "Nó nhuộm màu cho tế bào sắc tố",
            "Nó sửa RNA, nhờ đó protein thay đổi mà DNA không cần đột biến",
            "Nó đẩy mực ra khỏi ống phun nước",
          ],
          correctIndex: 1,
          explanation: "ADAR đổi adenosine trên RNA thành inosine, nên protein được tạo ra có thể khác đi.",
        },
      },
      adult: {
        title: "Bạch tuộc đổi màu và viết lại protein qua RNA",
        dek: "Da do dây thần kinh điều khiển, còn RNA thì có thể sửa linh hoạt.",
        body: "Với bạch tuộc và họ hàng của nó, ngụy trang là một cử động của cơ. Mỗi tế bào sắc tố là một túi màu có các sợi cơ tỏa ra xung quanh. Dây thần kinh làm các cơ ấy co lại, kéo túi căng rộng và để lộ màu. Khi cơ thả lỏng, màu ẩn đi. Bên dưới là những lớp phản chiếu ánh sáng, tạo ánh kim và sắc trắng sáng. Các mạch thần kinh ở thùy thị giác và ở da tạo ra hoa văn hợp với nền: loại chia cắt đường viền cơ thể, loại lốm đốm hoặc loại đồng màu.\n\nBạch tuộc, mực ống và mực nang còn có một khả năng khác: sửa RNA rất nhiều để thay đổi protein. Kiểu sửa này đổi adenosine (A) thành inosine (I), nên gọi là sửa A-sang-I. Ở thú, số vị trí được sửa thường ít. Ở nhóm bạch tuộc và mực, có hàng nghìn vị trí được sửa, nhất là trong hệ thần kinh. Nhờ vậy, các kênh ion và khớp thần kinh có thể thay đổi tốc độ hoạt động mà không phải chờ đột biến DNA.\n\nCái giá phải trả nằm ở tiến hóa. Một đột biến DNA có thể làm hỏng vị trí sửa đã được tinh chỉnh kỹ, nên sửa RNA nhiều có thể kìm hãm sự thay đổi của bộ gen. Ở nhiều gen thần kinh, bạch tuộc dường như đã “chọn” sự linh hoạt của RNA thay vì để DNA tiến hóa nhanh.",
        keyTakeaways: [
          "Bạch tuộc đổi màu nhờ cơ điều khiển các túi màu, cùng những lớp phản chiếu ánh sáng.",
          "Bạch tuộc và họ hàng thay đổi protein thần kinh nhờ sửa RNA kiểu A-sang-I rất nhiều.",
          "Sửa RNA nhiều có thể làm DNA ở chính những vị trí ấy tiến hóa chậm lại.",
        ],
        didYouKnow: "Bạch tuộc thường (Octopus vulgaris) giải được câu đố và học được cách mở lọ.",
        quiz: {
          question: "Vì sao sửa RNA nhiều có thể làm DNA tiến hóa chậm lại?",
          choices: [
            "Việc sửa dùng hết mực của bạch tuộc",
            "Một đột biến DNA có thể làm hỏng vị trí sửa có ích",
            "RNA đã sửa không tạo được protein",
          ],
          correctIndex: 1,
          explanation: "Khi một chức năng phụ thuộc vào vị trí sửa, thay đổi DNA ở gần đó có thể gây hại.",
        },
      },
      deep_dive: {
        title: "Mạch điều khiển túi màu và cách ADAR viết lại protein",
        dek: "Quang học của da, mạng thần kinh trong tay và sự linh hoạt của RNA.",
        body: "Mỗi cơ quan sắc tố (chromatophore) gồm một túi màu đàn hồi gắn với các sợi cơ tỏa tròn, do nơ-ron vận động điều khiển. Túi mở ra là nhờ cơ chủ động kéo. Túi co lại là nhờ tính đàn hồi của chính nó. Bên dưới, các phiến nhỏ trong iridophore tạo màu cấu trúc, tức là màu thay đổi theo góc nhìn, còn leucophore tán xạ ánh sáng ra nhiều hướng. Hoa văn được điều khiển theo nhiều cấp, từ các mạch thần kinh ở lớp áo và các thùy não xuống đến phản xạ tại chỗ của da. Da còn cảm nhận được ánh sáng mà không cần mắt, tạo thêm một vòng cảm giác.\n\nEnzyme ADAR thực hiện việc sửa A-sang-I trên RNA mạch kép. Inosine bắt cặp như guanosine, nên bộ ba mã hóa có thể đổi, vị trí cắt nối có thể dịch chuyển và cấu trúc RNA có thể được tinh chỉnh. Ở bạch tuộc và mực, việc sửa tập trung vào các RNA của hệ thần kinh, gồm cả những kênh ion nhạy với nhiệt độ, điều rất quan trọng ở vùng biển cực. Các nghiên cứu so sánh cho thấy mức độ sửa cao hơn nhiều so với ốc anh vũ hay thú.\n\nDấu vết để lại trong bộ gen là DNA gần các vị trí sửa ít thay đổi hơn. Điều này phù hợp với việc chọn lọc tự nhiên giữ lại khả năng sửa RNA. Vậy là bạch tuộc thích nghi theo hai nhịp: trong chưa đầy một giây ở da, và suốt cả đời ở RNA, trong khi trình tự DNA thay đổi tương đối ít.",
        keyTakeaways: [
          "Chromatophore là cơ quan do thần kinh và cơ điều khiển, nằm trên các lớp phản chiếu ánh sáng.",
          "ADAR viết lại protein thần kinh ở mức độ hiếm thấy trong giới động vật.",
          "Chọn lọc tự nhiên giữ lại các vị trí sửa, góp phần giải thích vì sao DNA ở những gen ấy đổi chậm hơn.",
        ],
        didYouKnow: "Ở một loài bạch tuộc Nam Cực, một vị trí trên RNA của kênh potassium được sửa ở gần như mọi bản sao, còn ở một loài nhiệt đới thì rất ít bản sao được sửa.",
        quiz: {
          question: "Trên RNA đã sửa, inosine thường được đọc như base nào?",
          choices: ["Adenosine", "Guanosine", "Thymidine"],
          correctIndex: 1,
          explanation: "Bộ máy tạo protein thường đọc inosine như guanosine.",
        },
      },
    },
  },
});
