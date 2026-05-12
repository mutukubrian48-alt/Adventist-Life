import React from 'react';
import { motion } from 'motion/react';
import { Search, Music, Heart, ChevronRight, Play, ArrowLeft, ArrowRight, ArrowUpDown, Plus, X, Copy, Type, Minus, Check, Maximize2, Minimize2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { Hymn } from '../types';
import { db } from '../lib/firebase';
import { collection, query, onSnapshot, addDoc } from 'firebase/firestore';

// Extensive collection of popular hymns to "install" directly to the platform
const INITIAL_HYMNS: Hymn[] = [
  // SDA Hymnal (English)
  {
    id: 'sda-1',
    number: 1,
    title: 'Praise to the Lord',
    lyrics: '1. Praise to the Lord, the Almighty, the King of creation!\nO my soul, praise Him, for He is thy health and salvation!\nAll ye who hear, now to His temple draw near;\nPraise Him in glad adoration.\n\n2. Praise to the Lord, who o’er all things so wondrously reigneth,\nShelters thee under His wings, yea, so gently sustaineth!\nHast thou not seen how thy desires e’er have been\nGranted in what He ordaineth?\n\n3. Praise to the Lord, who doth prosper thy work and defend thee;\nSurely His goodness and mercy here daily attend thee.\nPonder anew what the Almighty can do,\nIf with His love He befriend thee.',
    book: 'SDA Hymnal',
    author: 'Joachim Neander',
    composer: 'Stralsund Gesangbuch',
    meter: '14.14.4.7.8'
  },
  {
    id: 'sda-2',
    number: 2,
    title: 'All Creatures of Our God and King',
    lyrics: '1. All creatures of our God and King,\nLift up your voice and with us sing,\nAlleluia! Alleluia!\nThou burning sun with golden beam,\nThou silver moon with softer gleam!\n\nREFRAIN:\nO praise Him! O praise Him!\nAlleluia! Alleluia! Alleluia!\n\n2. Thou rushing wind that art so strong,\nYe clouds that sail in heaven along,\nO praise Him! Alleluia!\nThou rising morn, in praise rejoice,\nYe lights of evening, find a voice!\n\n3. Thou flowing water, pure and clear,\nMake music for thy Lord to hear,\nAlleluia! Alleluia!\nThou fire so masterful and bright,\nThat givest man both warmth and light!',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-3',
    number: 3,
    title: 'God Himself Is With Us',
    lyrics: '1. God Himself is with us; let us now adore Him,\nAnd with awe appear before Him.\nGod is in His temple, all within keep silence,\nProstrate lie with deepest reverence.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-4',
    number: 4,
    title: 'Praise, My Soul, the King of Heaven',
    lyrics: '1. Praise, my soul, the King of heaven;\nTo His feet thy tribute bring.\nRansomed, healed, restored, forgiven,\nEvermore His praises sing.\nAlleluia, alleluia!\nPraise the everlasting King!',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-5',
    number: 5,
    title: 'All People That On Earth Do Dwell',
    lyrics: '1. All people that on earth do dwell,\nSing to the Lord with cheerful voice;\nHim serve with mirth, His praise forthtell,\nCome ye before Him and rejoice.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-6',
    number: 6,
    title: 'O Worship the King',
    lyrics: '1. O worship the King, all glorious above,\nAnd gratefully sing His wonderful love;\nOur Shield and Defender, the Ancient of Days,\nPavilion’d in splendor, and girded with praise.\n\n2. O tell of His might, O sing of His grace,\nWhose robe is the light, whose canopy space;\nHis chariots of wrath the deep thunderclouds form,\nAnd dark is His path on the wings of the storm.\n\n3. Thy bountiful care, what tongue can recite?\nIt breathes in the air, it shines in the light;\nIt streams from the hills, it descends to the plain,\nAnd sweetly distills in the dew and the rain.',
    book: 'SDA Hymnal',
    author: 'Robert Grant',
    composer: 'Johann Michael Haydn',
    meter: '10.10.11.11'
  },
  {
    id: 'sda-7',
    number: 7,
    title: 'The Lord in Zion Reigneth',
    lyrics: '1. The Lord in Zion reigneth, let all the world rejoice,\nAnd come before His throne of grace with cheerful heart and voice;\nThe Lord in Zion reigneth, and be His name adored;\nLet every soul in every land proclaim the risen Lord.\n\n2. The Lord in Zion reigneth, who sits upon the throne,\nBefore whose face the ever-living host of heaven bow down;\nHe is the King of kings, the Lord of lords, our God and Savior too;\nO praise His name, ye people all, and give Him honor due.\n\n3. The Lord in Zion reigneth, and He will come again;\nLet every knee before Him bow, and every tongue proclaim;\nThe kingdom and the power and the glory shall be His,\nForever and forevermore, throughout eternal ease.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-8',
    number: 8,
    title: 'We Gather Together',
    lyrics: '1. We gather together to ask the Lord’s blessing;\nHe chastens and hastens His will to make known;\nThe wicked oppressing now cease from distressing;\nSing praises to His name He forgets not His own.\n\n2. Beside us to guide us, our God with us joining,\nOrdaining, maintaining His kingdom divine;\nSo from the beginning the fight we were winning;\nThou, Lord, wast at our side, all glory be Thine!\n\n3. We all do extol Thee, Thou Leader triumphant,\nAnd pray that Thou still our Defender wilt be;\nLet Thy congregation escape tribulation;\nThy name be ever praised! O Lord, make us free!',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-9',
    number: 9,
    title: 'Let All on Earth Their Voices Raise',
    lyrics: '1. Let all on earth their voices raise,\nTo sing the great Jehovah’s praise,\nAnd bless His holy name;\nHis glory let the heathen know,\nHis wonders to the nations show,\nHis saving grace proclaim.\n\n2. He framed the globe, He built the sphere,\nHe made the shining worlds appear,\nAnd His own name inscribed;\nLet high and low, and great and small,\nBefore His feet in reverence fall,\nAnd own Him for their God.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-10',
    number: 10,
    title: 'Come, Thou Almighty King',
    lyrics: '1. Come, Thou Almighty King,\nHelp us Thy name to sing,\nHelp us to praise!\nFather all glorious, o’er all victorious,\nCome and reign over us, Ancient of Days.\n\n2. Come, Thou Incarnate Word,\nGird on Thy mighty sword,\nOur prayer attend;\nCome and Thy people bless, and give Thy Word success;\nSpirit of holiness, on us descend.\n\n3. Come, Holy Comforter,\nThy sacred witness bear\nIn this glad hour;\nThou who almighty art, now rule in every heart,\nAnd ne’er from us depart, Spirit of power.',
    book: 'SDA Hymnal',
    author: 'Anonymous',
    composer: 'Felice de Giardini',
    meter: '6.6.4.6.6.6.4'
  },
  {
    id: 'sda-11',
    number: 11,
    title: 'The God of Abraham Praise',
    lyrics: '1. The God of Abraham praise,\nWho reigns enthroned above;\nAncient of everlasting days,\nAnd God of love;\nJehovah, Great I AM!\nBy earth and heaven confessed;\nI bow and bless the sacred name\nForever blest.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-12',
    number: 12,
    title: 'Joyful, Joyful, We Adore Thee',
    lyrics: '1. Joyful, joyful, we adore Thee,\nGod of glory, Lord of love;\nHearts unfold like flowers before Thee,\nOpening to the sun above.\nMelt the clouds of sin and sadness;\nDrive the dark of doubt away;\nGiver of immortal gladness,\nFill us with the light of day!\n\n2. All Thy works with joy surround Thee,\nEarth and heaven reflect Thy rays,\nStars and angels sing around Thee,\nCenter of unbroken praise;\nField and forest, vale and mountain,\nFlowery meadow, flashing sea,\nChanting bird and flowing fountain,\nCall us to rejoice in Thee.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-13',
    number: 13,
    title: 'Thine Is the Glory',
    lyrics: '1. Thine is the glory, risen, conquering Son;\nEndless is the victory, Thou o’er death hast won;\nAngels in bright raiment rolled the stone away,\nKept the folded grave clothes where Thy body lay.\n\nREFRAIN:\nThine is the glory, risen, conquering Son;\nEndless is the victory, Thou o’er death hast won.\n\n2. Lo! Jesus meets us, risen from the tomb;\nLovingly He greets us, scatters fear and gloom;\nLet the church with gladness, hymns of triumph sing,\nFor her Lord now liveth, death hath lost its sting.\n\n3. No more we doubt Thee, glorious Prince of life!\nLife is naught without Thee; aid us in our strife;\nMake us more than conquerors, through Thy deathless love:\nBring us safe through Jordan to Thy home above.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-14',
    number: 14,
    title: 'Let Us With a Gladsome Mind',
    lyrics: '1. Let us, with a gladsome mind,\nPraise the Lord, for He is kind;\nFor His mercies shall endure,\nEver faithful, ever sure.\n\n2. He with all-commanding might\nFilled the new-made world with light;\nFor His mercies shall endure,\nEver faithful, ever sure.\n\n3. All things living He doth feed,\nHis full hand supplies their need;\nFor His mercies shall endure,\nEver faithful, ever sure.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-15',
    number: 15,
    title: 'My Maker and My King',
    lyrics: '1. My Maker and my King,\nTo Thee my all I owe;\nThy sovereign bounty is the spring\nWhence all my blessings flow.\n\n2. The creature of Thy hand,\nOn Thee alone I live;\nMy God, Thy benefits demand\nMore praise than I can give.\n\n3. Lord, what can I impart\nWhen all is Thine before?\nThy love demands a thankful heart;\nThe gift, alas! how poor.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-16',
    number: 16,
    title: 'All People That On Earth Do Dwell',
    lyrics: '1. All people that on earth do dwell,\nSing to the Lord with cheerful voice;\nHim serve with mirth, His praise forthtell,\nCome ye before Him and rejoice.\n\n2. Know that the Lord is God indeed;\nWithout our aid He did us make;\nWe are His folk, He doth us feed,\nAnd for His sheep He doth us take.\n\n3. O enter then His gates with praise,\nApproach with joy His courts unto;\nPraise, laud, and bless His name always,\nFor it is seemly so to do.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-17',
    number: 17,
    title: 'Lord of All Being, Throned Afar',
    lyrics: '1. Lord of all being, throned afar,\nThy glory flames from sun and star;\nCenter and soul of every sphere,\nYet to each loving heart how near!\n\n2. Sun of our life, Thy quickening ray\nSheds on our path the glow of day;\nStar of our hope, Thy softened light\nCheers the long watches of the night.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-18',
    number: 18,
    title: 'Guide Me, O Thou Great Jehovah',
    lyrics: '1. Guide me, O Thou great Jehovah,\nPilgrim through this barren land;\nI am weak, but Thou art mighty,\nHold me with Thy powerful hand;\nBread of heaven, Bread of heaven,\nFeed me till I want no more.\n\n2. Open now the crystal fountain,\nWhence the healing stream doth flow;\nLet the fire and cloudy pillar\nLead me all my journey through;\nStrong Deliverer, strong Deliverer,\nBe Thou still my strength and shield.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-19',
    number: 19,
    title: 'At Thy Feet, Our God and Father',
    lyrics: '1. At Thy feet, our God and Father,\nWho hast blessed us all our days,\nWe with grateful hearts would gather\nTo begin the year with praise:\nPraise for light so brightly shining\nOn our steps from heaven above;\nPraise for mercies daily twining\nRound us golden cords of love.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-20',
    number: 20,
    title: 'O Praise Ye the Lord',
    lyrics: '1. O praise ye the Lord! Prepare your glad voice,\nHim late in the full assembly to sing:\nIn their great Creator let Israel rejoice,\nAnd children of Zion be glad in their King.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-21',
    number: 21,
    title: 'Immortal, Invisible, God Only Wise',
    lyrics: '1. Immortal, invisible, God only wise,\nIn light inaccessible hid from our eyes,\nMost blessed, most glorious, the Ancient of Days,\nAlmighty, victorious, Thy great name we praise.\n\n2. Unresting, unhasting, and silent as light,\nNor wanting, nor wasting, Thou rulest in might;\nThy justice like mountains high soaring above\nThy clouds which are fountains of goodness and love.\n\n3. To all life Thou givest, to both great and small;\nIn all life Thou livest, the true life of all;\nWe blossom and flourish as leaves on the tree,\nAnd wither and perish, but naught changeth Thee.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-22',
    number: 22,
    title: 'God Is Our Strength and Song',
    lyrics: '1. God is our strength and song,\nAnd His salvation ours;\nThen be His love in every tongue\nProclaimed with all our powers.\n\n2. Look up to yonder world,\nSee myriads round His throne;\nTheir golden harps are all untuned\nTo praises of His own.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-23',
    number: 23,
    title: 'All Things Bright and Beautiful',
    lyrics: '1. All things bright and beautiful,\nAll creatures great and small,\nAll things wise and wonderful,\nThe Lord God made them all.\n\n2. Each little flower that opens,\nEach little bird that sings,\nHe made their glowing colors,\nHe made their tiny wings.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-24',
    number: 24,
    title: 'Every Star Shall Sing a Carol',
    lyrics: '1. Every star shall sing a carol,\nEvery creature, high or low,\nShall approach the King of glory\nAs he through the world shall go!',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-25',
    number: 25,
    title: 'Praise the Lord, His Glories Show',
    lyrics: '1. Praise the Lord, His glories show,\nAlleluia! \nSaints within His courts below,\nAlleluia! \nAngels round His throne above,\nAlleluia! \nAll that see and share His love.\nAlleluia!',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-26',
    number: 26,
    title: 'Praise the Lord! Ye Heavens Adore Him',
    lyrics: '1. Praise the Lord! ye heavens adore Him;\nPraise Him, angels in the height;\nSun and moon, rejoice before Him;\nPraise Him, all ye stars of light.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-27',
    number: 27,
    title: 'Rejoice, Ye Pure in Heart!',
    lyrics: '1. Rejoice, ye pure in heart!\nRejoice, give thanks and sing;\nYour glorious banner wave on high,\nThe cross of Christ your King.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-33',
    number: 33,
    title: 'Sing a New Song to the Lord',
    lyrics: '1. Sing a new song to the Lord,\nHe to whom wonders belong!\nRejoice in His holy word,\nAnd join in the joyous song.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-34',
    number: 34,
    title: 'Wake the Song',
    lyrics: '1. Wake the song of joy and gladness;\nSend the notes of praise abroad;\nBanish every trace of sadness;\nLift the heart to praise the Lord.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-45',
    number: 45,
    title: 'Open Now Thy Gates of Beauty',
    lyrics: '1. Open now thy gates of beauty,\nZion, let me enter there;\nWhere my soul in joyful duty\nWaits for Him who answers prayer.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-73',
    number: 73,
    title: 'Holy, Holy, Holy',
    lyrics: '1. Holy, holy, holy! Lord God Almighty!\nEarly in the morning our song shall rise to Thee;\nHoly, holy, holy, merciful and mighty!\nGod in three Persons, blessed Trinity!\n\n2. Holy, holy, holy! All the saints adore Thee,\nCasting down their golden crowns around the glassy sea;\nCherubim and seraphim falling down before Thee,\nWhich wert, and art, and evermore shalt be.\n\n3. Holy, holy, holy! Though the darkness hide Thee,\nThough the eye of sinful man Thy glory may not see;\nOnly Thou art holy; there is none beside Thee,\nPerfect in power, in love, and purity.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-83',
    number: 83,
    title: 'O Worship the Lord',
    lyrics: '1. O worship the Lord in the beauty of holiness,\nBow down before Him, His glory proclaim;\nWith gold of obedience, and incense of lowliness,\nKneel and adore Him, the Lord is His name.\n\n2. Low at His feet lay thy burden of carefulness,\nHigh on His heart He will bear it for thee;\nComfort thy sorrows, and answer thy prayerfulness,\nGuiding thy steps as may best for thee be.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-86',
    number: 86,
    title: 'How Great Thou Art',
    lyrics: '1. O Lord my God, when I in awesome wonder,\nConsider all the worlds Thy hands have made;\nI see the stars, I hear the rolling thunder,\nThy power throughout the universe displayed.\n\nREFRAIN:\nThen sings my soul, My Savior God, to Thee,\nHow great Thou art, How great Thou art!\nThen sings my soul, My Savior God, to Thee,\nHow great Thou art, How great Thou art!\n\n2. When through the woods, and forest glades I wander,\nAnd hear the birds sing sweetly in the trees;\nWhen I look down, from lofty mountain grandeur\nAnd see the brook, and feel the gentle breeze.',
    book: 'SDA Hymnal',
    author: 'Carl Boberg',
    composer: 'Swedish Folk Melody',
    meter: '11.10.11.10 with Refrain'
  },
  {
    id: 'sda-88',
    number: 88,
    title: 'I Sing the Mighty Power of God',
    lyrics: '1. I sing the mighty power of God,\nThat made the mountains rise,\nThat spread the flowing seas abroad,\nAnd built the lofty skies.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-92',
    number: 92,
    title: 'This Is My Father\'s World',
    lyrics: '1. This is my Father’s world,\nAnd to my listening ears\nAll nature sings, and round me rings\nThe music of the spheres.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-100',
    number: 100,
    title: 'Great Is Thy Faithfulness',
    lyrics: '1. Great is Thy faithfulness, O God my Father,\nThere is no shadow of turning with Thee;\nThou changest not, Thy compassions, they fail not;\nAs Thou hast been Thou forever wilt be.\n\nREFRAIN:\nGreat is Thy faithfulness! Great is Thy faithfulness!\nMorning by morning new mercies I see;\nAll I have needed Thy hand hath provided—\nGreat is Thy faithfulness, Lord, unto me!\n\n2. Summer and winter, and springtime and harvest,\nSun, moon and stars in their courses above,\nJoin with all nature in manifold witness\nTo Thy great faithfulness, mercy and love.\n\n3. Pardon for sin and a peace that endureth,\nThine own dear presence to cheer and to guide;\nStrength for today and bright hope for tomorrow,\nBlessings all mine, with ten thousand beside!',
    book: 'SDA Hymnal',
    author: 'Thomas O. Chisholm',
    composer: 'William M. Runyan',
    meter: '11.10.11.10 with Refrain'
  },
  {
    id: 'sda-101',
    number: 101,
    title: 'Children of the Heavenly Father',
    lyrics: '1. Children of the heavenly Father\nSafely in His bosom gather;\nNestling bird nor star in heaven\nSuch a refuge e’er was given.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-102',
    number: 102,
    title: 'Fairest Lord Jesus',
    lyrics: '1. Fairest Lord Jesus, Ruler of all nature,\nO Thou of God and man the Son,\nThee will I cherish, Thee will I honor,\nThou, my soul’s glory, joy, and crown.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-103',
    number: 103,
    title: 'Steal Away',
    lyrics: '1. Steal away, steal away, steal away to Jesus!\nSteal away, steal away home; I ain’t got long to stay here.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-104',
    number: 104,
    title: 'My Shepherd Will Supply My Need',
    lyrics: '1. My Shepherd will supply my need,\nJehovah is His name;\nIn pastures fresh He makes me feed,\nBeside the living stream.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-108',
    number: 108,
    title: 'Amazing Grace',
    lyrics: '1. Amazing grace! how sweet the sound,\nThat saved a wretch like me!\nI once was lost, but now am found,\nWas blind, but now I see.\n\n2. ’Twas grace that taught my heart to fear,\nAnd grace my fears relieved;\nHow precious did that grace appear\nThe hour I first believed!\n\n3. Through many dangers, toils and snares,\nI have already come;\n’Tis grace hath brought me safe thus far,\nAnd grace will lead me home.',
    book: 'SDA Hymnal',
    author: 'John Newton',
    composer: 'Virginia Harmony',
    meter: 'CM'
  },
  {
    id: 'sda-143',
    number: 143,
    title: 'Silent Night',
    lyrics: '1. Silent night, holy night,\nAll is calm, all is bright\nRound yon virgin mother and child.\nHoly infant, so tender and mild,\nSleep in heavenly peace,\nSleep in heavenly peace.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-152',
    number: 152,
    title: 'Tell Me the Story of Jesus',
    lyrics: '1. Tell me the story of Jesus,\nWrite on my heart every word;\nTell me the story most precious,\nSweetest that ever was heard.\n\nREFRAIN:\nTell me the story of Jesus,\nWrite on my heart every word;\nTell me the story most precious,\nSweetest that ever was heard.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-181',
    number: 181,
    title: 'Does Jesus Care?',
    lyrics: '1. Does Jesus care when my heart is pained\nToo deeply for mirth or song,\nAs the burdens press, and the cares distress,\nAnd the way grows weary and long?\n\nREFRAIN:\nO yes, He cares, I know He cares,\nHis heart is touched with my grief;\nWhen the days are weary, the long nights dreary,\nI know my Savior cares.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-183',
    number: 183,
    title: 'I Will Sing of Jesus\' Love',
    lyrics: '1. I will sing of Jesus’ love,\nEnthroned in might above;\nHe left His home and royal crown,\nTo lay His life for me adown.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-184',
    number: 184,
    title: 'Jesus Shall Reign',
    lyrics: '1. Jesus shall reign where’er the sun\nDoes his successive journeys run;\nHis kingdom stretch from shore to shore,\nTill moons shall wax and wane no more.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-213',
    number: 213,
    title: 'Jesus Is Coming Again',
    lyrics: '1. Lift up the trumpet, and loud let it ring:\nJesus is coming again!\nCheer up, ye pilgrims, be joyful and sing:\nJesus is coming again!\n\nREFRAIN:\nComing again, coming again,\nJesus is coming again!',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-214',
    number: 214,
    title: 'We Have This Hope',
    lyrics: '1. We have this hope that burns within our hearts,\nHope in the coming of the Lord.\nWe have this faith that Christ alone imparts,\nFaith in the promise of His Word.\nWe believe the time is near,\nWhen the nations far and near\nShall awake, and shout, and sing\nHallelujah! Christ is King!',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-245',
    number: 245,
    title: 'More About Jesus',
    lyrics: '1. More about Jesus would I know,\nMore of His grace to others show;\nMore of His saving fullness see,\nMore of His love who died for me.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-248',
    number: 248,
    title: 'O, How I Love Jesus',
    lyrics: '1. There is a name I love to hear,\nI love to sing its worth;\nIt sounds like music in mine ear,\nThe sweetest name on earth.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-251',
    number: 251,
    title: 'He Lives!',
    lyrics: '1. I serve a risen Savior,\nHe’s in the world today;\nI know that He is living,\nWhatever men may say.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-272',
    number: 272,
    title: 'Give Me the Bible',
    lyrics: '1. Give me the Bible, star of gladness gleaming,\nTo cheer the wanderer lone and tempest tossed;\nNo storm can hide that radiance peaceful beaming,\nSince Jesus came to seek and save the lost.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-300',
    number: 300,
    title: 'Rock of Ages',
    lyrics: '1. Rock of Ages, cleft for me,\nLet me hide myself in Thee;\nLet the water and the blood,\nFrom Thy riven side which flowed,\nBe of sin the double cure,\nCleanse me from its guilt and power.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-309',
    number: 309,
    title: 'I Surrender All',
    lyrics: '1. All to Jesus I surrender,\nAll to Him I freely give;\nI will ever love and trust Him,\nIn His presence daily live.\n\nREFRAIN:\nI surrender all, I surrender all;\nAll to Thee, my blessed Savior,\nI surrender all.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-313',
    number: 313,
    title: 'Just As I Am',
    lyrics: '1. Just as I am, without one plea,\nBut that Thy blood was shed for me,\nAnd that Thou bidst me come to Thee,\nO Lamb of God, I come, I come!',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-322',
    number: 322,
    title: 'Nothing Between',
    lyrics: '1. Nothing between my soul and my Savior,\nNaught of this world’s delusive dream;\nI have renounced all sinful pleasure,\nJesus is mine, there’s nothing between.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-330',
    number: 330,
    title: 'Take My Life and Let It Be',
    lyrics: '1. Take my life and let it be\nConsecrated, Lord, to Thee;\nTake my moments and my days,\nLet them flow in ceaseless praise.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-334',
    number: 334,
    title: 'Come, Thou Fount of Every Blessing',
    lyrics: '1. Come, Thou Fount of every blessing,\nTune my heart to sing Thy grace;\nStreams of mercy, never ceasing,\nCall for songs of loudest praise.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-340',
    number: 340,
    title: 'Jesus Saves',
    lyrics: '1. We have heard the joyful sound:\nJesus saves! Jesus saves!\nSpread the tidings all around:\nJesus saves! Jesus saves!',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-341',
    number: 341,
    title: 'To God Be the Glory',
    lyrics: '1. To God be the glory, great things He hath done;\nSo loved He the world that He gave us His Son,\nWho yielded His life an atonement for sin,\nAnd opened the life gate that all may go in.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-369',
    number: 369,
    title: 'Bringing in the Sheaves',
    lyrics: '1. Sowing in the morning, sowing seeds of kindness,\nSowing in the noontide and the dewy eve;\nWaiting for the harvest, and the time of reaping,\nWe shall come rejoicing, bringing in the sheaves.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-373',
    number: 373,
    title: 'Seeking the Lost',
    lyrics: '1. Seeking the lost, yes, kindly entreating\nGentle-ly wooing them back to the fold;\nAnswer-ing "Yes" to the Savior’s dear pleading,\nTell-ing them now of His love yet untold.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-422',
    number: 422,
    title: 'Marching to Zion',
    lyrics: '1. Come, we that love the Lord,\nAnd let our joys be known;\nJoin in a song with sweet accord,\nAnd thus surround the throne.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-462',
    number: 462,
    title: 'Blessed Assurance',
    lyrics: '1. Blessed assurance, Jesus is mine!\nO what a foretaste of glory divine!\nHier of salvation, purchase of God,\nBorn of His Spirit, washed in His blood.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-469',
    number: 469,
    title: 'Leaning on the Everlasting Arms',
    lyrics: '1. What a fellowship, what a joy divine,\nLeaning on the everlasting arms;\nWhat a blessedness, what a peace is mine,\nLeaning on the everlasting arms.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-499',
    number: 499,
    title: 'What a Friend We Have in Jesus',
    lyrics: '1. What a friend we have in Jesus,\nAll our sins and griefs to bear!\nWhat a privilege to carry\nEverything to God in prayer!',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-500',
    number: 500,
    title: 'Take Time to Be Holy',
    lyrics: '1. Take time to be holy, speak oft with thy Lord;\nAbide in Him always, and feed on His Word.\nMake friends of God’s children, help those who are weak,\nForgetting in nothing His blessing to seek.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-501',
    number: 501,
    title: 'Tis the Blessed Hour of Prayer',
    lyrics: '1. ’Tis the blessed hour of prayer, when our hearts lowly bend,\nAnd we gather to Jesus, our Savior and Friend;\nIf we come to Him in faith, His protection to share,\nWhat a balm for the weary! O how blessed is prayer!',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-508',
    number: 508,
    title: 'Anywhere With Jesus',
    lyrics: '1. Anywhere with Jesus I can safely go,\nAnywhere He leads me in this world below;\nAnywhere without Him dearest joys would fade;\nAnywhere with Jesus I am not afraid.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-518',
    number: 518,
    title: 'Standing on the Promises',
    lyrics: '1. Standing on the promises of Christ my King,\nThrough eternal ages let His praises ring;\nGlory in the highest, I will shout and sing,\nStanding on the promises of God.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-522',
    number: 522,
    title: 'My Hope Is Built on Nothing Less',
    lyrics: '1. My hope is built on nothing less\nThan Jesus’ blood and righteousness;\nI dare not trust the sweetest frame,\nBut wholly lean on Jesus’ name.\n\nREFRAIN:\nOn Jordan’s stormy banks I stand,\nAnd cast a wishful eye\nTo Canaan’s fair and happy land,\nWhere my possessions lie.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-524',
    number: 524,
    title: '’Tis So Sweet to Trust in Jesus',
    lyrics: '1. ’Tis so sweet to trust in Jesus,\nJust to take Him at His word;\nJust to rest upon His promise;\nJust to know, "Thus saith the Lord."',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-537',
    number: 537,
    title: 'He Leadeth Me',
    lyrics: '1. He leadeth me! O blessed thought!\nO words with heavenly comfort fraught!\nWhate’er I do, where’er I be,\nStill ’tis God’s hand that leadeth me!',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-567',
    number: 567,
    title: 'Have Thine Own Way, Lord',
    lyrics: '1. Have Thine own way, Lord! Have Thine own way!\nThou art the Potter, I am the clay.\nMold me and make me after Thy will,\nWhile I am waiting, yielded and still.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-612',
    number: 612,
    title: 'Onward, Christian Soldiers!',
    lyrics: '1. Onward, Christian soldiers, marching as to war,\nWith the cross of Jesus going on before!\nChrist, the royal Master, leads against the foe;\nForward into battle, see, His banners go!',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-623',
    number: 623,
    title: 'I Will Sing of My Redeemer',
    lyrics: '1. I will sing of my Redeemer,\nAnd His wondrous love to me;\nOn the cruel cross He suffered,\nFrom the curse to set me free.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-625',
    number: 625,
    title: 'Higher Ground',
    lyrics: '1. I’m pressing on the upward way,\nNew heights I’m gaining every day;\nStill praying as I onward bound,\n"Lord, plant my feet on higher ground."',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-109',
    number: 109,
    title: 'Marvelous Grace',
    lyrics: '1. Marvelous grace of our loving Lord,\nGrace that exceeds our sin and our guilt!\nYonder on Calvary’s mount outpoured,\nThere where the blood of the Lamb was spilt.\n\nREFRAIN:\nGrace, grace, God’s grace,\nGrace that will pardon and cleanse within;\nGrace, grace, God’s grace,\nGrace that is greater than all our sin!',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-111',
    number: 111,
    title: 'It Is Well With My Soul',
    lyrics: '1. When peace, like a river, attendeth my way,\nWhen sorrows like sea billows roll;\nWhatever my lot, Thou hast taught me to say,\nIt is well, it is well with my soul.\n\nREFRAIN:\nIt is well (it is well),\nWith my soul (with my soul),\nIt is well, it is well with my soul.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-121',
    number: 121,
    title: 'Go, Tell It on the Mountain',
    lyrics: '1. Go, tell it on the mountain,\nOver the hills and everywhere;\nGo, tell it on the mountain,\nThat Jesus Christ is born.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-125',
    number: 125,
    title: 'Joy to the World',
    lyrics: '1. Joy to the world, the Lord is come!\nLet earth receive her King;\nLet every heart prepare Him room,\nAnd heaven and nature sing.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-240',
    number: 240,
    title: 'Fairest Lord Jesus',
    lyrics: '1. Fairest Lord Jesus, Ruler of all nature,\nO Thou of God and man the Son,\nThee will I cherish, Thee will I honor,\nThou, my soul’s glory, joy, and crown.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-336',
    number: 336,
    title: 'There Is a Fountain',
    lyrics: '1. There is a fountain filled with blood\nDrawn from Immanuel’s veins;\nAnd sinners, plunged beneath that flood,\nLose all their guilty stains.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-473',
    number: 473,
    title: 'Nearer, My God, to Thee',
    lyrics: '1. Nearer, my God, to Thee, nearer to Thee!\nE’en though it be a cross that raiseth me,\nStill all my song shall be, nearer, my God, to Thee;\nNearer, my God, to Thee, nearer to Thee!',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-492',
    number: 492,
    title: 'Like a River Glorious',
    lyrics: '1. Like a river glorious, is God’s perfect peace,\nOver all victorious, in its bright increase;\nPerfect, yet it floweth, fuller every day,\nPerfect, yet it groweth, deeper all the way.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-516',
    number: 516,
    title: 'All the Way My Savior Leads Me',
    lyrics: '1. All the way my Savior leads me,\nWhat have I to ask beside?\nCan I doubt His tender mercy,\nWho through life has been my Guide?',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-528',
    number: 528,
    title: 'A Shelter in the Time of Storm',
    lyrics: '1. The Lord’s our Rock, in Him we hide,\nA shelter in the time of storm;\nSecure whatever ill betide,\nA shelter in the time of storm.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-570',
    number: 570,
    title: 'Will Your Anchor Hold?',
    lyrics: '1. Will your anchor hold in the storms of life,\nWhen the clouds unfold their wings of strife?\nWhen the strong tides lift, and the cables strain,\nWill your anchor drift, or firm remain?',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-618',
    number: 618,
    title: 'Stand Up! Stand Up for Jesus!',
    lyrics: '1. Stand up, stand up for Jesus,\nYe soldiers of the cross;\nLift high His royal banner,\nIt must not suffer loss.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-645',
    number: 645,
    title: 'God Be with You',
    lyrics: '1. God be with you till we meet again;\nBy His counsels guide, uphold you,\nWith His sheep securely fold you;\nGod be with you till we meet again.',
    book: 'SDA Hymnal'
  },
  {
    id: 'sda-652',
    number: 652,
    title: 'Love at Home',
    lyrics: '1. There is beauty all around,\nWhen there’s love at home;\nThere is joy in every sound,\nWhen there’s love at home.',
    book: 'SDA Hymnal'
  },

  // Nyimbo za Kristo (Swahili)
  {
    id: 'nzk-1',
    number: 1,
    title: 'Msalaba wa Kristo',
    lyrics: '1. Nitaimba sifa zake Yesu,\nAliyekufa msalabani;\nAlichukua dhambi zangu zote,\nAkanipa amani moyoni.\n\nKIITIKIO:\nMsalabani, msalabani,\nNilikoona nuru pia,\nNa mzigo wa moyo ukanitoka;\nKwa imani nikapata kuona,\nNa sasa ninafurahi daima.\n\n2. Alinifuata mbali sana,\nNilipokuwa nimepotea;\nKwa pendo lake akanivuta,\nNa sasa mimi ni mali yake.\n\n3. Aliniondoa gizani mwangu,\nNa sasa niko nuruni mwake;\nSitamtupa kamwe Mwokozi,\nNitatembea naye milele.',
    book: 'Nyimbo za Kristo'
  },
  {
    id: 'nzk-2',
    number: 2,
    title: 'Ee Mungu Wangu',
    lyrics: '1. Ee Mungu wangu, nitakusifu,\nNitakuabudu kwa moyo wangu;\nWewe ndiwe Mwamba wa wokovu,\nNiko salama mkononi mwako.\n\n2. Katika giza unaniongoza,\nUnanipa nuru ya kweli yako;\nKamwe sitaogopa jambo lolote,\nKwa kuwa wewe u pamoja nami.\n\n3. Wema na fadhili zitanifuata,\nSiku zote za maisha yangu;\nNami nitakaa nyumbani mwa Bwana,\nSiku zote na hata milele.',
    book: 'Nyimbo za Kristo'
  },
  {
    id: 'nzk-3',
    number: 3,
    title: 'Mchunga Mwema',
    lyrics: '1. Mchunga mwema tuseme nawe,\nTukusikie utuonyeshe;\nKondoo wako unatulinda,\nUtuongoze kila wakati.\n\n2. Sisi ni wako, Bwana mmoja,\nUtuchunge na utulishe;\nUtulinde na mbwa mwitu,\nUkae nasi kila mahali.\n\n3. Hata turudipo nyumbani,\nUtubariki Mwokozi mwema;\nTuone kile ambacho kwacho,\nUmetuita tangu zamani.',
    book: 'Nyimbo za Kristo'
  },
  {
    id: 'nzk-4',
    number: 4,
    title: 'Mungu Mtukufu',
    lyrics: '1. Mtakatifu, Mtakatifu, Mtakatifu!\nMungu Mwenyezi, asubuhi yetu,\nSifa zitapaa kwako;\nMtakatifu, Mtakatifu, Mtakatifu!\nWa rehema, Mungu wa utatu.\n\n2. Mtakatifu, Mtakatifu, Mtakatifu!\nWakuu wote wanakuinamia,\nBahari ya kioo mbele yako;\nMalaika na makerubi,\nWanaabudu mbele ya kiti chako.\n\n3. Mtakatifu, Mtakatifu, Mtakatifu!\nHata kama giza limekufunika,\nNa dhambi imetupofusha sisi;\nWewe pekee ni mtakatifu,\nSifa na enzi ni zako milele.',
    book: 'Nyimbo za Kristo'
  },
  {
    id: 'nzk-5',
    number: 5,
    title: 'Bwana u Sehemu Yangu',
    lyrics: '1. Bwana u sehemu yangu,\nRafiki yangu wewe;\nKatika safari yangu,\nTatembea na wewe.\n\nKIITIKIO:\nPamoja na wewe, Pamoja na wewe,\nKatika safari yangu, Tatembea na wewe.\n\n2. Siombi mali ya dunia,\nWala sifa hapa;\nLakini unijalie,\nNitembee na wewe.\n\n3. Uniongoze njiani,\nHadi nifike mbinguni;\nHuko kule juu mbinguni,\nNitakaa na wewe.',
    book: 'Nyimbo za Kristo'
  },
  {
    id: 'nzk-6',
    number: 6,
    title: 'Bwana Ndiye Mchungaji Wangu',
    lyrics: '1. Bwana ndiye mchungaji wangu,\nSitapungukiwa na neno lolote;\nKatika majani mabichi sana,\nUnanilaza na kunipumzisha.\n\n2. Hunihuisha nafsi yangu,\nNa kuniongoza katika haki;\nKwa ajili ya jina lake,\nAnanitayarisha njiani mwa baraka.\n\n3. Nijapopita bonde la giza,\nSitagopa maovu kamwe;\nGongo na bakora yako,\nZinanifariji kila wakati.',
    book: 'Nyimbo za Kristo'
  },
  {
    id: 'nzk-7',
    number: 7,
    title: 'Tumsifu Mungu',
    lyrics: '1. Tumsifu Mungu kwa kila jambo,\nYeye ni chanzo cha baraka zote;\nViumbe vyote vimsifu sasa,\nMalaika kote waimbe sifa.\n\n2. Msifuni Baba, Msifuni Mwana,\nMsifuni Roho Mtakatifu;\nMungu wa mbinguni, Mungu wa duniani,\nSifa na enzi ni zako milele.',
    book: 'Nyimbo za Kristo'
  },
  {
    id: 'nzk-8',
    number: 8,
    title: 'Siku Njema',
    lyrics: '1. Siku njema ya kuabudu,\nTumekuja mbele zako Bwana;\nTukumbuke wema wako mkuu,\nSifa zivume kote duniani.\n\n2. Bwana Yesu ametuita,\nTujazwe na neema yake;\nTusizimike taa zetu,\nHadi atakaporudi tena.\n\n3. Katika hekalu lako Bwana,\nTunaomba baraka zako;\nUtubariki sote leo,\nHata tutakapoonana tena.',
    book: 'Nyimbo za Kristo'
  },
  {
    id: 'nzk-9',
    number: 9,
    title: 'Yesu Unipendaye',
    lyrics: '1. Yesu unipendaye,\nKwako ninakimbilia;\nMaji yanayofurika,\nYasinitoshe kabisa.\n\n2. Unifiche, Mwokozi,\nHadi dhoruba ipite;\nUniongoze salama,\nHadi nifike mbinguni.\n\n3. Kwako kuna rehema,\nZinatosha kabisa;\nUnifunike kwa damu,\nYako tangu sasa pia.',
    book: 'Nyimbo za Kristo'
  },
  {
    id: 'nzk-10',
    number: 10,
    title: 'Tenzi za Rohoni',
    lyrics: '1. Tuimbe sifa za Bwana kwa furaha,\nYeye ni Mfalme wa amani;\nAlituokoa kwa neema yake,\nTumsifu sasa na hata milele.\n\n2. Tazameni upendo wake mkuu,\nAlioonyesha kwa ajili yetu;\nAlituita tuwe wake,\nTufike naye mbinguni kwa Baba.\n\n3. Mwokozi mpendwa, tunakutegemea,\nKatika kila hali ya maisha;\nUnatupa nguvu na ujasiri,\nKushinda majaribu ya nyakati.',
    book: 'Nyimbo za Kristo'
  },
  {
    id: 'nzk-11',
    number: 11,
    title: 'Twende kwa Yesu',
    lyrics: '1. Twende kwa Yesu, rafiki wa kweli,\nYeye anatupenda sana sisi;\nAlitoa maisha yake kwa ajili yetu,\nIli sote tupate wokovu mkuu.\n\n2. Yeye ni nuru ya maisha yetu,\nKiongozi bora katika safari;\nTukimfuata hatutapotea,\nTufike naye mbinguni kwa Baba.\n\n3. Anatusubiri kwa mikono miwili,\nTuje kwake leo bila kuchelewa;\nUpendo wake hautatupa kamwe,\nTusifu jina lake daima.',
    book: 'Nyimbo za Kristo'
  },
  {
    id: 'nzk-12',
    number: 12,
    title: 'Tumsifu Mungu',
    lyrics: '1. Kolezeni vigelegele vya sifa,\nKwa Bwana Mungu aliyetuumba;\nYeye ni mkuu, yeye ni mwaminifu,\nSifa na utukufu ni zake milele.\n\n2. Jua na mwezi vinamtukuza,\nNyota za mbinguni zinaimba sifa;\nViumbe vyote vinamsujudia,\nMungu wa ajabu na mwenye nguvu.\n\n3. Na sisi sote tumpigie sifa,\nKwa mioyo yetu na vinywa vyetu;\nAlituokoa kwa neema yake,\nTumsifu sasa na hata milele.',
    book: 'Nyimbo za Kristo'
  },
  {
    id: 'nzk-13',
    number: 13,
    title: 'Nina Wimbo wa Furaha',
    lyrics: '1. Nina wimbo wa furaha sana,\nKuhusu Yesu Mwokozi wangu;\nAlinikomboa kwa damu yake,\nSasa mimi ni mali yake milele.\n\n2. Nilikuwa gerezani mwa dhambi,\nAkaniweka huru kabisa;\nAmanina kuu imetawala,\nMoyoni mwangu kila wakati.\n\n3. Nitamsifu kwa nyimbo na zaburi,\nHadi nifike mbinguni kwake;\nHuko nitamwimbia kwa furaha,\nUtukufu mkuu kwa Mungu.',
    book: 'Nyimbo za Kristo'
  },
  {
    id: 'nzk-14',
    number: 14,
    title: 'Yesu u Rafiki wa Karibu',
    lyrics: '1. Yesu u rafiki wa karibu sana,\nMwenye upendo na huruma nyingi;\nUnanikumbatia katika shida,\nUnanifariji kila wakati.\n\n2. Nijapokuwa na huzuni kuu,\nUnanipa tumaini la kweli;\nUnanitia nguvu ya kushinda,\nMajaribu yote ya duniani.\n\n3. Utukae nasi katika safari,\nUshike mkono wetu daima;\nHadi tutakapofika mbinguni,\nKuishi nawe milele yote.',
    book: 'Nyimbo za Kristo'
  },
  {
    id: 'nzk-15',
    number: 15,
    title: 'Nipe Habari za Yesu',
    lyrics: '1. Nipe habari za Yesu,\nAndika moyoni mwangu;\nNipe habari nzuri sana,\nIli nifurahie daima.\n\nKIITIKIO:\nNipe habari za Yesu,\nAndika moyoni mwangu;\nNipe habari nzuri sana,\nIli nifurahie daima.\n\n2. Alipozaliwa Bethlehem,\nMalaika walimsifu;\nWalimwimbia kwa furaha,\nUtukufu juu kwa Mungu.\n\n3. Alipojaribu kuteswa,\nAlishinda majaribu;\nAlitoa maisha yake,\nKufia watu wa dhambi.',
    book: 'Nyimbo za Kristo'
  },
  {
    id: 'nzk-16',
    number: 16,
    title: 'Chakutumainia',
    lyrics: '1. Chakutumainia sina,\nIla damu yake Bwana;\nSina wema wa kutosha,\nDhambi zangu kuziosha.\n\nKIITIKIO:\nKwake Yesu nasimama,\nNdiye mwamba ni salama;\nNdiye mwamba ni salama.\n\n2. Njia yangu iwe ndefu,\nYeye ndiye mwangaza;\nHatua zangu naziweka,\nMikononi mwake Bwana.\n\n3. Hata giza likizidi,\nYeye ni nuru yangu;\nKamwe sitaogopa jambo,\nYeye ni kimbilio langu.',
    book: 'Nyimbo za Kristo'
  },
  {
    id: 'nzk-17',
    number: 17,
    title: 'Ninao Wimbo Mzuri',
    lyrics: '1. Ninao wimbo mzuri,\nWimbo wa ajabu sana;\nKuhusu Yesu Mwokozi,\nAlinitoa shimoni.\n\n2. Nilipotea porini,\nAlinifuata mbali;\nAkanivuta kwa pendo,\nNirudi katika kundi.\n\n3. Sasa ninafurahia,\nUpendo wake wa ajabu;\nNitamsifu daima,\nHata nitakapomwona.',
    book: 'Nyimbo za Kristo'
  },
  {
    id: 'nzk-18',
    number: 18,
    title: 'Msingi wa Imani',
    lyrics: '1. Msingi wa imani yangu,\nUko kwa Yesu Mwokozi;\nKatika dhoruba kali,\nNinakaa kwake salama.\n\n2. Dunia ikinitupa,\nYeye ananikubali;\nUpendo wake ni mkuu,\nHauna mipaka yoyote.\n\n3. Nijapopita mashakani,\nYeye ni msaada wangu;\nAnanishika mkono,\nKuniongoza njiani.',
    book: 'Nyimbo za Kristo'
  },
  {
    id: 'nzk-19',
    number: 19,
    title: 'Yesu Kimbilio Langu',
    lyrics: '1. Yesu kimbilio langu,\nNinakuja kwako sasa;\nDhambi zangu naziweka,\nMsalabani kwako Bwana.\n\n2. Sina mwingine wa kwenda,\nIla wewe pekee yako;\nUnanisamehe dhambi,\nNa kunipa amani kuu.\n\n3. Niletee baraka zako,\nZinazobubujika daima;\nNishibe upendo wako,\nHata nifike mbinguni.',
    book: 'Nyimbo za Kristo'
  },
  {
    id: 'nzk-20',
    number: 20,
    title: 'Kaa Nami',
    lyrics: '1. Kaa nami, usiku unakuja,\nGiza yazidi, Bwana ukae nami;\nWasaidizi wengine wakikosa,\nUliye msaada wa wanyonge, ukae nami.\n\n2. Siku zetu za maisha yapita,\nFuraha ya dunia hufifia;\nKila kiumbe hapa huharibika,\nWewe usiyebadilika, ukae nami.\n\n3. Nahitaji kukuona saa zote,\nKushinda majaribu ya shetani;\nWewe ni kiongozi bora daima,\nKatika jua na mawingu, ukae nami.',
    book: 'Nyimbo za Kristo'
  },
  {
    id: 'nzk-21',
    number: 21,
    title: 'Yesu u Mwema Sana',
    lyrics: '1. Yesu u mwema sana,\nUnanipenda daima;\nUpendo wako wa ajabu,\nHauishi kamwe milele.\n\n2. Aliondoka mbinguni,\nKuja kutafuta mimi;\nNilipokuwa nimepotea,\nAliniokoa kwa pendo.\n\n3. Atarudi tena hapa,\nKuchukua watu wake;\nTupate kukaa naye,\nMbinguni kwa Baba yake.',
    book: 'Nyimbo za Kristo'
  },
  {
    id: 'nzk-22',
    number: 22,
    title: 'Tuimbe Sifa za Bwana',
    lyrics: '1. Tuimbe sifa za Bwana,\nKwa nyimbo na vigelegele;\nYeye ni Mungu mkuu,\nAnastahili heshima.\n\n2. Aliumba ulimwengu,\nNa vyote vilivyomo;\nNyota na jua na mwezi,\nVinasifu jina lake.\n\n3. Kwa mikono ya rehema,\nAnatuongoza sote;\nTufurahi daima,\nKatika neema yake.',
    book: 'Nyimbo za Kristo'
  },
  {
    id: 'nzk-23',
    number: 23,
    title: 'Yesu Anakuita',
    lyrics: '1. Yesu anakuita sasa,\nUsifikirie mambo ya dunia;\nNjoo kwake leo upate pumziko,\nAtakusamehe dhambi zako zote.\n\n2. Milango ya mbingu iko wazi,\nKwa kila atakayekuja;\nUsikawie ndugu yangu,\nYesu anakungojea wewe.\n\n3. Maisha yapita kama moshi,\nDunia hapa si nyumbani;\nTafuta kimbilio leo,\nHuko kwa Yesu Mwokozi.',
    book: 'Nyimbo za Kristo'
  },
  {
    id: 'nzk-30',
    number: 30,
    title: 'Niongoze, Bwana',
    lyrics: '1. Niongoze, Bwana, katika safari,\nUishike mkono wangu kila siku;\nNisiende peke yangu njiani,\nNiongoze hadi nifike mbinguni.\n\n2. Giza linapokuja katika njia,\nUwe nuru ya hatua zangu;\nNisiweze kuanguka kamwe,\nUwe msaada wangu Mwokozi.\n\n3. Hata nikifika mtoni mwa giza,\nUwe nami kuvuka salama;\nHadi nikae nawe mbinguni,\nMilele yote bila hofu.',
    book: 'Nyimbo za Kristo'
  },
  {
    id: 'nzk-45',
    number: 45,
    title: 'Nimepata Mwokozi',
    lyrics: '1. Nimepata Mwokozi,\nNimepata amani;\nYesu ameyafuta\nDhambi zangu moyoni.\n\n2. Sasa ninafurahi,\nKatika neema yake;\nAlinivuta kwake,\nKwa upendo mkuu mwa.\n\n3. Nitamsifu Mwokozi,\nHadi nifike juu;\nTutaishi pamoja,\nMbinguni kwa Baba.',
    book: 'Nyimbo za Kristo'
  },
  {
    id: 'nzk-50',
    number: 50,
    title: 'Nina Haja Nawe',
    lyrics: '1. Nina haja nawe, kila saa Bwana;\nUpendo wako tu, hunipa amana.\n\nKIITIKIO:\nNinahitaji, Bwana,\nKila saa nakuomba;\nBaraka zako Bwana,\nNipe sasa hivi.\n\n2. Nina haja nawe, ukae nami;\nMajaribu yakija, nishinde yote.\n\n3. Nina haja nawe, uwe mwalimu;\nUnieleze kweli, nifate neno.',
    book: 'Nyimbo za Kristo'
  },
  {
    id: 'nzk-56',
    number: 56,
    title: 'Mwokozi u Rafiki',
    lyrics: '1. Mwokozi u rafiki wa kweli,\nUnajua shida zetu zote;\nUnatufariji kila wakati,\nUnatupatia ushindi mkubwa.\n\n2. Nijapokuwa na huzuni moyoni,\nUnatupa furaha ya ajabu;\nUpendo wako hauna kikomo,\nNi wa milele na hata milele.\n\n3. Tusifu jina lake Mwokozi,\nKwa nguvu zetu na vinywa vyetu;\nAlituokoa kwa neema hii,\nTumsifu sasa na kila mara.',
    book: 'Nyimbo za Kristo'
  },
  {
    id: 'nzk-67',
    number: 67,
    title: 'Mwamba Wenye Imara',
    lyrics: '1. Mwamba wenye imara, kwako nitajificha;\nMaji na damu hiyo, iliyotoka kwako;\nInisafishe kabisa, na dhambi zangu zote;\nUnifiche salama, katika pendo lako.\n\n2. Kazi zangu zote, hazitoshi kabisa;\nHata nifanye nini, siwezi kujiokoa;\nIla wewe pekee, Mwokozi wa dunia;\nUnifiche salama, katika kimbilio.\n\n3. Sina kitu mkononi, nakuja msalabani;\nUchi naja kwako, unifishe nguo;\nWanyonge wanakuta, msaada kwako Bwana;\nUnifiche salama, mpenzi wa roho.',
    book: 'Nyimbo za Kristo'
  },
  {
    id: 'nzk-78',
    number: 78,
    title: 'Salama Moyoni',
    lyrics: '1. Salama moyoni, salama kwa Yesu,\nNikikaa kwake sina hofu;\nAnaniongoza kwa mkono wake,\nHadi nifike mbinguni kwake.\n\nKIITIKIO:\nSalama, salama,\nMoyoni mwangu nina salama;\nSalama sana kwa Yesu,\nMoyoni mwangu nina salama.\n\n2. Njia yangu iwe ngumu kiasi gani,\nYesu yupo nami kila wakati;\nAnanifariji katika shida,\nAnanipa ushindi wa ajabu.\n\n3. Hata dunia initupilia mbali,\nYeye ni rafikia daima;\nAnanilinda na dhoruba zote,\nNiko salama mkononi mwake.',
    book: 'Nyimbo za Kristo'
  },
  {
    id: 'nzk-98',
    number: 98,
    title: 'Tuhubiri Neno',
    lyrics: '1. Tuhubiri neno lake Bwana,\nKatikati ya giza na dhambi;\nNuru yake iangaze kote,\nIli watu wote waokolewe.\n\n2. Ulimwengu unangojea nuru,\nTuseme habari za Mwokozi;\nAlituagiza sote kusema,\nUpendo wake wa ajabu sana.\n\n3. Tuende kote kwa mataifa,\nTuhubiri injili ya kweli;\nHadi kila mtuasikie habari,\nNa kupata wokovu wa ajabu.',
    book: 'Nyimbo za Kristo'
  },
  {
    id: 'nzk-100',
    number: 100,
    title: 'Ee Mfinyanzi',
    lyrics: '1. Ee Mfinyanzi mkuu, niko kwako sasa;\nUnifinyange mimi, uwezavyo wewe;\nNinakusujudia, unifanye upya;\nNiongoze njiani, katika pendo lako.\n\n2. Moyo wangu uwe msafi kabisa,\nIli nikutumikie kwa bidii;\nUnitoe uchafu wa dhambi zote,\nNifanye chombo cha sifa zako.\n\n3. Ninakupa maisha yangu yote,\nUyaongoze katika mapenzi;\nHata mwisho wa safari ya hapa,\nNikae nawe mbinguni juu.',
    book: 'Nyimbo za Kristo'
  },
  {
    id: 'nzk-102',
    number: 102,
    title: 'Tukitenda Kazi',
    lyrics: '1. Tukitenda kazi ya Bwana,\nKwa bidii na furaha kuu;\nTutapata taji mbinguni,\nHuko kwa Baba wa milele.\n\n2. Tusichoke hata sekunde,\nKufanya kazi ya Mwokozi;\nMaana muda unayoyoma,\nUsiku unakuja upesi.\n\n3. Tutapokea thawabu yetu,\nTukishinda majaribu yote;\nTutaishi na Yesu daima,\nMbinguni kwa utukufu mkubwa.',
    book: 'Nyimbo za Kristo'
  },
  {
    id: 'nzk-115',
    number: 115,
    title: 'Nipe Biblia',
    lyrics: '1. Nipe Biblia, nyota ya furaha,\nIli niongozwe njiani mwa Bwana;\nHaiwezi giza kuiziba nuru,\nIliyotoka mbinguni kwa Baba.\n\nKIITIKIO:\nNipe Biblia, ni nuru ya mbinguni,\nHadithi zake zinafurahisha;\nNipe Biblia, neno lake Bwana,\nIli nishinde majaribu yote.\n\n2. Nipe Biblia ninapoanguka,\nIli ininue na kunituliza;\nAhadi zake ni nanga ya roho,\nInaniweka salama daima.\n\n3. Nipe Biblia hadi safari yangu,\nIishe salama mbinguni kwa Baba;\nHuko nitaona nuru ya ajabu,\nIliyotangazwa katika Biblia.',
    book: 'Nyimbo za Kristo'
  },
  {
    id: 'nzk-120',
    number: 120,
    title: 'Saa Heri ya Maombi',
    lyrics: '1. Saa heri ya maombi,\nUnatutoa duniani;\nUnatuleta kwa Baba,\nTupate msaada kwake.\n\n2. Saa heri ya maombi,\nInatufariji moyo;\nTunapozembea kweli,\nInatupa nguvu mpya.\n\n3. Saa heri ya maombi,\nTamani lake ni kuu;\nHata nifike mbinguni,\nNitasifu maombi.',
    book: 'Nyimbo za Kristo'
  },
  {
    id: 'nzk-131',
    number: 131,
    title: 'Usipite, Mwokozi',
    lyrics: '1. Usipite, Mwokozi,\nUnisikie;\nUkiwazuru wengine,\nUsinitoke.\n\nKIITIKIO:\nYesu, Yesu,\nUnisikie;\nUkiwazuru wengine,\nUsinitoke.\n\n2. Mbele ya kiti chako,\nNinasujudu;\nNakuomba Mwokozi,\nUnisamehe.\n\n3. Wewe ndiwe Mwokozi,\nPekee wa kweli;\nUnifiche salama,\nKatika pendo.',
    book: 'Nyimbo za Kristo'
  },
  {
    id: 'nzk-136',
    number: 136,
    title: 'Nafsi Yangu Ina Wimbo',
    lyrics: '1. Nafsi yangu ina wimbo,\nWimbo wa ajabu sana;\nYesu ameyatandaza\nMapenzi yake kwangu.\n\n2. Nilipokuwa nimevunjika,\nAlinipa tumaini;\nSina hofu tena kamwe,\nYeye ni nuru yangu.\n\n3. Nitaimba sifa zake,\nHadi nifike mbinguni;\nHuko tutaimba sote,\nUtukufu kwa Mwokozi.',
    book: 'Nyimbo za Kristo'
  },
  {
    id: 'nzk-148',
    number: 148,
    title: 'Neema ya Ajabu',
    lyrics: '1. Neema ya ajabu, sifa kwa Mungu,\nIliyookoa mtu kama mimi;\nNilipotea lakini nimepatikana,\nNilikuwa kipofu sasa naona.\n\n2. Neema hiyo ilifundisha moyo,\nKuogopa na kuondoa hofu;\nNi jinsi gani neema hiyo ilionekana,\nSaa ile nilipoanza kuamini.\n\n3. Katika hatari, shida na nyavu,\nNimekwisha pita salama;\nNeema hiyo imeniweka hadi sasa,\nNa neema hiyo itaniongoza nyumbani.\n\n4. Atatupa baraka tele mbinguni,\nKwa miaka elfu kumi na zaidi;\nHatuwezi kuchoka kumsifu Bwana,\nKwa neema yake ya ajabu sana.',
    book: 'Nyimbo za Kristo'
  },
  {
    id: 'nzk-210',
    number: 210,
    title: 'Tufurahi Sote',
    lyrics: '1. Tufurahi sote katika Bwana,\nYeye ni Mungu wa majeshi;\nAmefanya mambo makuu sana,\nTumpigie vigelegele vya sifa!\n\n2. Alitukomboa kutoka kifungoni,\nKwa damu yake takatifu;\nLeo sisi tuko huru kabisa,\nTufurahi daima katika neno.\n\n3. Ututafutie neno lako Bwana,\nIli sote tuishi nalo;\nHata tutakapomwona Mwokozi,\nSifa zitavuma milele yote.',
    book: 'Nyimbo za Kristo'
  },
  {
    id: 'nzk-234',
    number: 234,
    title: 'Yesu Anakuja',
    lyrics: '1. Sikia sauti ya tarumbeta,\nYesu anakuja mara ya pili;\nTayari ndugu yangu kumlaki,\nMfalme wa amani na utukufu.\n\n2. Mawingu yanajaa utukufu,\nMalaika wanamsifu sana;\nKila jicho litamwona Mwokozi,\nUjasiri wake ni mkuu sana.\n\n3. Tujiandae sote kwa furaha,\nMaana saa inakaribia;\nTutaishi naye mbinguni kule,\nMilele yote na hata milele.',
    book: 'Nyimbo za Kristo'
  }
];

export default function Hymnals() {
  const [activeBook, setActiveBook] = React.useState<'SDA Hymnal' | 'Nyimbo za Kristo'>('SDA Hymnal');
  const [search, setSearch] = React.useState('');
  const [selectedHymn, setSelectedHymn] = React.useState<Hymn | null>(null);
  const [sortOrder, setSortOrder] = React.useState<'recent' | 'number'>('number');
  const [hymns, setHymns] = React.useState<Hymn[]>(INITIAL_HYMNS);
  const [isLoading, setIsLoading] = React.useState(true);
  const [favorites, setFavorites] = React.useState<string[]>(() => {
    const saved = localStorage.getItem('hymnal_favorites');
    return saved ? JSON.parse(saved) : [];
  });
  const [showOnlyFavorites, setShowOnlyFavorites] = React.useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = React.useState(false);
  const [isSaving, setIsSaving] = React.useState(false);
  const [newHymn, setNewHymn] = React.useState({
    number: '',
    title: '',
    lyrics: '',
    book: 'SDA Hymnal' as 'SDA Hymnal' | 'Nyimbo za Kristo',
    author: '',
    composer: '',
    meter: ''
  });

  const [fontSize, setFontSize] = React.useState(22);
  const [copied, setCopied] = React.useState(false);
  const [isFullScreen, setIsFullScreen] = React.useState(false);
  const [currentVerseIdx, setCurrentVerseIdx] = React.useState(0);

  const parsedHymn = React.useMemo(() => {
    if (!selectedHymn) return { pages: [] };
    
    const blocks = selectedHymn.lyrics.split(/\n\n+/);
    const verses: string[] = [];
    let chorus: string | null = null;

    blocks.forEach(block => {
      const trimmed = block.trim();
      if (!trimmed) return;

      if (trimmed.toUpperCase().startsWith('REFRAIN:') || 
          trimmed.toUpperCase().startsWith('KIITIKIO:') || 
          trimmed.toUpperCase().startsWith('CHORUS:')) {
        chorus = trimmed;
      } else {
        verses.push(trimmed);
      }
    });

    // Interleave: Verse 1, Chorus, Verse 2, Chorus...
    const pages: { text: string; isChorus: boolean }[] = [];
    verses.forEach((v, idx) => {
      pages.push({ text: v, isChorus: false });
      if (chorus) {
        pages.push({ text: chorus, isChorus: true });
      }
    });

    return { pages };
  }, [selectedHymn]);

  React.useEffect(() => {
    setCurrentVerseIdx(0);
  }, [selectedHymn]);

  const [jumpNumber, setJumpNumber] = React.useState('');

  const handleJump = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(jumpNumber);
    if (isNaN(num)) return;
    
    const target = bookHymns.find(h => h.number === num);
    if (target) {
      setSelectedHymn(target);
      setJumpNumber('');
      // Scroll to top of list if needed, but selecting it shows it in reader
    } else {
      alert(`Hymn No. ${num} not found in this book.`);
    }
  };

  const handleCopy = () => {
    if (selectedHymn) {
      navigator.clipboard.writeText(`${selectedHymn.title}\n\n${selectedHymn.lyrics}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSaveHymn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHymn.number || !newHymn.title || !newHymn.lyrics) {
      alert('Please fill in all fields');
      return;
    }

    setIsSaving(true);
    try {
      await addDoc(collection(db, 'hymns'), {
        number: parseInt(newHymn.number),
        title: newHymn.title,
        lyrics: newHymn.lyrics,
        book: newHymn.book,
        author: newHymn.author,
        composer: newHymn.composer,
        meter: newHymn.meter,
        createdAt: new Date().toISOString()
      });
      setIsAddModalOpen(false);
      setNewHymn({ 
        number: '', 
        title: '', 
        lyrics: '', 
        book: 'SDA Hymnal',
        author: '',
        composer: '',
        meter: ''
      });
    } catch (error) {
      console.error('Error adding hymn: ', error);
      alert('Failed to save hymn. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  React.useEffect(() => {
    const q = query(collection(db, 'hymns'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedHymns = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Hymn));
      
      // Merge initial hymns with database hymns
      const combined = [...INITIAL_HYMNS];
      fetchedHymns.forEach(fh => {
        if (!combined.find(ch => ch.number === fh.number && ch.book === fh.book)) {
          combined.push(fh);
        }
      });
      
      setHymns(combined);
      setIsLoading(false);
    }, (error) => {
      console.error("Firestore read error:", error);
      setIsLoading(false); // Stop loading even if error to show initial songs
    });

    return () => unsubscribe();
  }, []);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => {
      const next = prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id];
      localStorage.setItem('hymnal_favorites', JSON.stringify(next));
      return next;
    });
  };

  const bookHymns = React.useMemo(() => {
    let bh = hymns.filter(h => h.book === activeBook);
    
    if (showOnlyFavorites) {
      bh = bh.filter(h => favorites.includes(h.id));
    }

    if (search) {
      bh = bh.filter(h => 
        h.title.toLowerCase().includes(search.toLowerCase()) || 
        h.number.toString().includes(search)
      );
    }
    
    if (sortOrder === 'number') {
      return [...bh].sort((a, b) => a.number - b.number);
    }
    return bh;
  }, [activeBook, sortOrder, hymns, search]);
  
  const currentIndex = selectedHymn ? bookHymns.findIndex(h => h.id === selectedHymn.id) : -1;

  const handleNext = () => {
    if (currentIndex < bookHymns.length - 1) {
      setSelectedHymn(bookHymns[currentIndex + 1]);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setSelectedHymn(bookHymns[currentIndex - 1]);
    }
  };

  return (
    <div className={cn(
      "p-4 md:p-8 transition-all duration-500 min-h-screen relative bg-[#1b1b98]"
    )}>
      {/* Full Screen Reader Overlay */}
      {isFullScreen && selectedHymn && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[100] bg-white flex flex-col"
        >
          <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-white shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center font-bold">
                {selectedHymn.number}
              </div>
              <h3 className="text-xl font-bold text-slate-900">{selectedHymn.title}</h3>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex bg-slate-50 border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                <button 
                  onClick={() => setFontSize(Math.max(14, fontSize - 2))}
                  className="p-2.5 hover:bg-white text-slate-500 transition-colors border-r border-slate-100"
                >
                  <Minus size={16} />
                </button>
                <div className="px-4 flex items-center gap-2 text-slate-400 bg-white">
                  <Type size={14} />
                  <span className="text-xs font-bold text-slate-600">{fontSize}</span>
                </div>
                <button 
                  onClick={() => setFontSize(Math.min(64, fontSize + 2))}
                  className="p-2.5 hover:bg-white text-slate-500 transition-colors border-l border-slate-100"
                >
                  <Plus size={16} />
                </button>
              </div>
              <button 
                onClick={() => setIsFullScreen(false)}
                className="p-3 bg-slate-100 text-slate-600 rounded-xl hover:bg-slate-200 transition-all font-bold group flex items-center gap-2 shadow-sm"
              >
                <Minimize2 size={18} className="group-hover:scale-110 transition-transform" />
                <span className="text-xs uppercase tracking-widest hidden sm:inline">Exit Full Screen</span>
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto bg-stone-50/20 p-8 md:p-24 flex flex-col items-center justify-center text-center">
            <motion.div
              key={`fs-${selectedHymn.id}-p-${currentVerseIdx}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-4xl w-full"
            >
              {parsedHymn.pages[currentVerseIdx]?.isChorus && (
                <p className="text-sm font-bold text-blue-500 uppercase tracking-[0.4em] mb-12">Chorus / Refrain</p>
              )}
              
              <pre 
                className={cn(
                  "whitespace-pre-wrap font-serif leading-relaxed italic transition-all",
                  parsedHymn.pages[currentVerseIdx]?.isChorus ? "text-slate-600 opacity-90" : "text-slate-900 font-medium"
                )}
                style={{ fontSize: `${parsedHymn.pages[currentVerseIdx]?.isChorus ? fontSize * 0.95 : fontSize}px` }}
              >
                {parsedHymn.pages[currentVerseIdx]?.text}
              </pre>
            </motion.div>
          </div>

          <div className="p-8 border-t border-slate-100 bg-white flex flex-col items-center gap-6 shadow-2xl">
            <div className="flex gap-4">
              <button
                onClick={() => setCurrentVerseIdx(prev => Math.max(0, prev - 1))}
                disabled={currentVerseIdx === 0}
                className="w-14 h-14 rounded-2xl bg-white border border-slate-200 text-slate-400 hover:text-blue-600 hover:border-blue-300 disabled:opacity-20 transition-all shadow-sm flex items-center justify-center"
              >
                <ArrowLeft size={24} />
              </button>
              <div className="flex gap-3 flex-wrap justify-center items-center px-6 bg-slate-50 rounded-2xl border border-slate-100">
                {parsedHymn.pages.map((p, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentVerseIdx(idx)}
                    className={cn(
                      "w-3 h-3 rounded-full transition-all",
                      currentVerseIdx === idx 
                        ? "bg-blue-600 w-10" 
                        : p.isChorus ? "bg-blue-200" : "bg-slate-300 hover:bg-slate-400"
                    )}
                  />
                ))}
              </div>
              <button
                onClick={() => setCurrentVerseIdx(prev => Math.min(parsedHymn.pages.length - 1, prev + 1))}
                disabled={currentVerseIdx === parsedHymn.pages.length - 1}
                className="w-14 h-14 rounded-2xl bg-blue-600 text-white hover:bg-black disabled:opacity-30 transition-all shadow-xl shadow-blue-600/20 flex items-center justify-center"
              >
                <ArrowRight size={24} />
              </button>
            </div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em]">
              Section {currentVerseIdx + 1} of {parsedHymn.pages.length}
            </div>
          </div>
        </motion.div>
      )}

      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.08] pointer-events-none"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?auto=format&fit=crop&q=80&w=1920")',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />

      <div className="relative z-10">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div>
            <h2 className="text-3xl font-bold tracking-tight leading-none mb-2 text-white">Hymnal Library</h2>
            <p className="text-white/60 text-sm font-medium">Find your favorite hymns for worship.</p>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setShowOnlyFavorites(!showOnlyFavorites)}
              className={cn(
                "flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all shadow-lg active:scale-95",
                showOnlyFavorites 
                  ? "bg-rose-500 text-white shadow-rose-500/20" 
                  : "bg-white border border-slate-200 text-slate-500 hover:text-rose-500 hover:border-rose-200"
              )}
            >
              <Heart size={16} fill={showOnlyFavorites ? "currentColor" : "none"} />
              <span className="hidden sm:inline">Favorites</span>
            </button>
            <button 
              onClick={() => setIsAddModalOpen(true)}
              className="group flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-black transition-all shadow-lg shadow-blue-600/20 active:scale-95"
            >
              <Plus size={16} className="group-hover:rotate-90 transition-transform" /> 
              Add Hymn
            </button>
            <div className="flex p-1 rounded-xl bg-white/10 backdrop-blur-md border border-white/10">
              {['SDA Hymnal', 'Nyimbo za Kristo'].map((book) => (
                <button
                  key={book}
                  onClick={() => {
                    setActiveBook(book as any);
                    setSelectedHymn(null);
                  }}
                  className={cn(
                    "px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all",
                    activeBook === book 
                      ? "bg-white text-[#1b1b98] shadow-md"
                      : "text-white/60 hover:text-white"
                  )}
                >
                  {book}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex gap-2">
              <div className="relative group flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-white transition-colors" size={18} />
                <input 
                  type="text" 
                  placeholder="Search title..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-hidden focus:ring-2 focus:ring-white/20 focus:border-white transition-all font-medium text-white placeholder:text-white/20"
                />
              </div>
              <form onSubmit={handleJump} className="w-24 relative group">
                <input 
                  type="number" 
                  placeholder="No."
                  value={jumpNumber}
                  onChange={(e) => setJumpNumber(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-3 text-sm focus:outline-hidden focus:ring-2 focus:ring-white/20 focus:border-white transition-all font-bold text-center text-white placeholder:text-white/20"
                />
              </form>
              <button
                onClick={() => setSortOrder(prev => prev === 'recent' ? 'number' : 'recent')}
                title="Sort by Number"
                className={cn(
                  "p-3 rounded-xl border transition-all flex items-center justify-center",
                  sortOrder === 'number' 
                    ? "bg-white border-white text-[#1b1b98] shadow-lg" 
                    : "bg-white/5 border-white/10 text-white/60 hover:border-white/30 hover:bg-white/10"
                )}
              >
                <ArrowUpDown size={20} />
              </button>
            </div>

            <div className="space-y-2 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
              {isLoading ? (
                [1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="w-full h-16 bg-white/5 animate-pulse rounded-xl border border-white/10" />
                ))
              ) : bookHymns.length > 0 ? (
                bookHymns.map((hymn) => (
                  <motion.button
                    key={hymn.id}
                    onClick={() => setSelectedHymn(hymn)}
                    whileHover={{ x: 3 }}
                    className={cn(
                      "w-full flex items-center gap-4 p-4 rounded-xl border transition-all text-left",
                      selectedHymn?.id === hymn.id 
                        ? "bg-white border-white text-[#1b1b98]" 
                        : "bg-white/5 border-white/10 hover:border-white/20 text-white"
                    )}
                  >
                    <div className={cn(
                      "w-10 h-10 rounded-lg flex items-center justify-center font-bold shrink-0",
                      selectedHymn?.id === hymn.id ? "bg-[#1b1b98] text-white" : "bg-white/10 text-white/40"
                    )}>
                      {hymn.number}
                    </div>
                    <div className="flex-1 overflow-hidden">
                      <p className="font-bold truncate text-sm tracking-wide">{hymn.title}</p>
                      <p className={cn(
                        "text-[10px] uppercase font-semibold opacity-70",
                        selectedHymn?.id === hymn.id ? "text-[#1b1b98]/60" : "text-white/40"
                      )}>
                        {hymn.book}
                      </p>
                    </div>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(hymn.id);
                      }}
                      className={cn(
                        "p-2 rounded-lg transition-all",
                        favorites.includes(hymn.id) 
                          ? (selectedHymn?.id === hymn.id ? "text-rose-600 bg-rose-50" : "text-rose-400 bg-rose-400/10")
                          : "text-white/20 hover:text-rose-400 hover:bg-white/10"
                      )}
                    >
                      <Heart size={16} fill={favorites.includes(hymn.id) ? "currentColor" : "none"} />
                    </button>
                    <ChevronRight size={18} className={selectedHymn?.id === hymn.id ? "text-[#1b1b98]" : "text-white/20"} />
                  </motion.button>
                ))
              ) : (
                <div className="text-center py-12 text-white/30">
                  <Search size={32} className="mx-auto mb-2 opacity-20" />
                  <p className="text-sm font-medium">No hymns found matching your search.</p>
                </div>
              )}
            </div>
          </div>

          {/* Reader Area */}
          <div className="lg:col-span-8">
            {selectedHymn ? (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden min-h-[500px] flex flex-col"
              >
                <div className="p-8 border-b border-white/10 bg-white/5 backdrop-blur-md flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-3xl font-bold text-white tracking-tight leading-none mb-2">{selectedHymn.title}</h3>
                    <p className="text-xs font-bold text-blue-300 uppercase tracking-widest flex items-center gap-2">
                      <Music size={14} /> Hymn No. {selectedHymn.number} • {selectedHymn.book}
                    </p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2">
                      {selectedHymn.author && (
                        <p className="text-[10px] font-medium text-white/40 uppercase tracking-wider">
                          Author: <span className="text-white/70">{selectedHymn.author}</span>
                        </p>
                      )}
                      {selectedHymn.composer && (
                        <p className="text-[10px] font-medium text-white/40 uppercase tracking-wider">
                          Composer: <span className="text-white/70">{selectedHymn.composer}</span>
                        </p>
                      )}
                      {selectedHymn.meter && (
                        <p className="text-[10px] font-medium text-white/40 uppercase tracking-wider">
                          Meter: <span className="text-white/70">{selectedHymn.meter}</span>
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex bg-white/5 border border-white/10 rounded-xl overflow-hidden backdrop-blur-sm">
                      <button 
                        onClick={() => setFontSize(Math.max(14, fontSize - 2))}
                        className="p-2.5 hover:bg-white/10 text-white/60 transition-colors border-r border-white/10"
                        title="Decrease text size"
                      >
                        <Minus size={16} />
                      </button>
                      <div className="px-3 flex items-center gap-2 text-white/40 bg-white/5">
                        <Type size={14} />
                        <span className="text-[10px] font-bold text-white">{fontSize}</span>
                      </div>
                      <button 
                        onClick={() => setFontSize(Math.min(48, fontSize + 2))}
                        className="p-2.5 hover:bg-white/10 text-white/60 transition-colors border-l border-white/10"
                        title="Increase text size"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    
                    <button 
                      onClick={handleCopy}
                      className={cn(
                        "p-3 rounded-xl border transition-all text-white/60 hover:text-white",
                        copied ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-400" : "bg-white/5 border-white/10 hover:border-white/30"
                      )}
                      title="Copy lyrics"
                    >
                      {copied ? <Check size={18} /> : <Copy size={18} />}
                    </button>

                    <button 
                      onClick={() => setIsFullScreen(true)}
                      className="p-3 rounded-xl border border-white/10 bg-white/5 text-white/60 hover:text-white hover:border-white/30 transition-all shadow-sm"
                      title="Full screen mode"
                    >
                      <Maximize2 size={18} />
                    </button>

                    <button className="w-12 h-12 bg-white text-[#1b1b98] rounded-full flex items-center justify-center hover:bg-red-50 transition-all shadow-xl active:scale-95">
                      <Play fill="currentColor" size={20} className="ml-1" />
                    </button>
                  </div>
                </div>
                <div className="p-8 md:p-12 flex-1 flex flex-col items-center justify-start text-center overflow-y-auto bg-white/5">
                  <div className="max-w-2xl w-full flex flex-col items-center gap-8 mt-4">
                    <motion.div
                      key={`${selectedHymn.id}-p-${currentVerseIdx}`}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="w-full flex flex-col items-center justify-center min-h-[300px]"
                    >
                      {parsedHymn.pages[currentVerseIdx]?.isChorus && (
                        <p className="text-[10px] font-bold text-blue-300 uppercase tracking-[0.2em] mb-8">Chorus / Refrain</p>
                      )}
                      
                      <pre 
                        className={cn(
                          "whitespace-pre-wrap font-serif leading-relaxed italic transition-all",
                          parsedHymn.pages[currentVerseIdx]?.isChorus ? "text-white/80" : "text-white"
                        )}
                        style={{ fontSize: `${parsedHymn.pages[currentVerseIdx]?.isChorus ? fontSize * 0.95 : fontSize}px` }}
                      >
                        {parsedHymn.pages[currentVerseIdx]?.text}
                      </pre>
                    </motion.div>
                  </div>
                </div>

                {/* Verse Navigation */}
                <div className="px-8 py-4 border-t border-white/10 bg-white/5 flex items-center justify-center gap-4">
                  <button
                    onClick={() => setCurrentVerseIdx(prev => Math.max(0, prev - 1))}
                    disabled={currentVerseIdx === 0}
                    className="p-2 rounded-lg text-white/40 hover:text-white disabled:opacity-20 transition-all"
                    title="Previous"
                  >
                    <ArrowLeft size={18} />
                  </button>
                  <div className="flex gap-2 flex-wrap justify-center max-w-[200px] md:max-w-none">
                    {parsedHymn.pages.map((p, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentVerseIdx(idx)}
                        className={cn(
                          "w-2 h-2 rounded-full transition-all",
                          currentVerseIdx === idx 
                            ? "bg-white w-6" 
                            : p.isChorus ? "bg-white/20" : "bg-white/10 hover:bg-white/30"
                        )}
                        title={p.isChorus ? "Chorus" : `Verse ${Math.floor(idx / 2) + 1}`}
                      />
                    ))}
                  </div>
                  <button
                    onClick={() => setCurrentVerseIdx(prev => Math.min(parsedHymn.pages.length - 1, prev + 1))}
                    disabled={currentVerseIdx === parsedHymn.pages.length - 1}
                    className="p-2 rounded-lg text-white/40 hover:text-white disabled:opacity-20 transition-all"
                    title="Next"
                  >
                    <ArrowRight size={18} />
                  </button>
                </div>

                <div className="p-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 bg-white/5">
                  <div className="flex w-full sm:w-auto gap-3">
                    <button 
                      onClick={handlePrevious}
                      className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-sm font-bold text-white/70 hover:text-white hover:border-white/30 transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-sm active:scale-95"
                      disabled={currentIndex <= 0}
                    >
                      <ArrowLeft size={16} /> <span className="hidden sm:inline">Previous</span>
                    </button>
                    <button 
                      onClick={handleNext}
                      className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-white text-[#1b1b98] rounded-xl text-sm font-bold hover:bg-blue-50 transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-xl active:scale-95"
                      disabled={currentIndex >= bookHymns.length - 1}
                    >
                      <span className="hidden sm:inline">Next Song</span> <ArrowRight size={16} />
                    </button>
                  </div>
                  <div className="text-[10px] text-white/40 font-bold uppercase tracking-widest">
                    Song {currentIndex + 1} of {bookHymns.length}
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="h-full min-h-[500px] border-2 border-dashed border-white/10 rounded-3xl flex flex-col items-center justify-center text-white/30 p-8 text-center space-y-4 bg-white/5 backdrop-blur-sm">
                <Music size={48} strokeWidth={1} />
                <div>
                  <p className="font-bold text-white/60 uppercase tracking-wider">Select a Hymn</p>
                  <p className="text-sm font-medium">Choose a song from the list to view its lyrics.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add Hymn Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="bg-white rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden"
          >
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
                  <Music size={20} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Add New Hymn</h3>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Entry to digital archive</p>
                </div>
              </div>
              <button 
                onClick={() => setIsAddModalOpen(false)}
                className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-900 transition-all"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveHymn} className="p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Hymn Number</label>
                  <input 
                    type="number"
                    required
                    value={newHymn.number}
                    onChange={(e) => setNewHymn(prev => ({ ...prev, number: e.target.value }))}
                    placeholder="e.g. 100"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Hymnal Book</label>
                  <select 
                    value={newHymn.book}
                    onChange={(e) => setNewHymn(prev => ({ ...prev, book: e.target.value as any }))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium appearance-none"
                  >
                    <option value="SDA Hymnal">SDA Hymnal (English)</option>
                    <option value="Nyimbo za Kristo">Nyimbo za Kristo (Swahili)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Song Title</label>
                <input 
                  type="text"
                  required
                  value={newHymn.title}
                  onChange={(e) => setNewHymn(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Enter hymn title..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Full Lyrics</label>
                <textarea 
                  required
                  rows={8}
                  value={newHymn.lyrics}
                  onChange={(e) => setNewHymn(prev => ({ ...prev, lyrics: e.target.value }))}
                  placeholder="1. First verse goes here...&#10;&#10;Chorus:..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-4 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium resize-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Author</label>
                  <input 
                    type="text"
                    value={newHymn.author}
                    onChange={(e) => setNewHymn(prev => ({ ...prev, author: e.target.value }))}
                    placeholder="e.g. John Newton"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Composer</label>
                  <input 
                    type="text"
                    value={newHymn.composer}
                    onChange={(e) => setNewHymn(prev => ({ ...prev, composer: e.target.value }))}
                    placeholder="e.g. Lowell Mason"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Meter</label>
                  <input 
                    type="text"
                    value={newHymn.meter}
                    onChange={(e) => setNewHymn(prev => ({ ...prev, meter: e.target.value }))}
                    placeholder="e.g. 8.6.8.6"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                  />
                </div>
              </div>

              <div className="pt-2 flex gap-3">
                <button 
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold uppercase tracking-widest text-[10px] hover:bg-slate-200 transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  disabled={isSaving}
                  className="flex-[2] py-4 bg-blue-600 text-white rounded-2xl font-bold uppercase tracking-widest text-[10px] hover:bg-black transition-all shadow-xl shadow-blue-600/20 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isSaving ? 'Saving to Archive...' : 'Save Hymn'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
