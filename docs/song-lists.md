# 英文／日文歌單

`seeds/taiwan-western-japanese-2026.json`，英文與日文各 300 首，2000、2010、2020 年代各 100 首。部署後首次啟動加入題庫，**全部是草稿**，由管理員試聽後開放。

## 來源與排序

- 排名依據：KKBOX 風雲榜台灣區「西洋」與「日語」每週單曲榜，2005-10 至 2026-12，每兩週取樣一次，共 553 期。2005 年 10 月以前沒有資料。
- 熱度＝每期依名次給分後加總，長期留在榜上的歌排前面；新專輯整張上榜一兩週的歌分數很低。2000–2005 年的歌因此是依後來在台灣持續被聽的程度排名。
- 年代以歌曲首發年份歸類，不是榜單年份；重發與精選輯的日期已人工校正。
- 歌曲資料與試聽來自 Apple 台灣商店，2026-12-24 逐首確認 600 首都有試聽。

## 選歌規則

- 只收 2000 年後首發的錄音室版本；排除現場、混音、伴奏、翻唱重製與開場白。
- 沿用題庫的 Feat 規則：歌名或歌手欄標示 feat. 的歌不收。
- 已在 K-POP／華語曲庫的歌手不重複收。
- 每位歌手在每個年代最多 6 首；日文 2010 年代 8 首、2020 年代 10 首，因為 YOASOBI、米津玄師、Ado 等確實有較多熱門歌。
- 「英文」依 KKBOX 的西洋分類，少數不是英語，例如 Despacito、Dragostea Din Tei。
- 主唱逐曲標註。製作人名義的歌以實際主唱為準，例如 Faded 是女聲。

## 名稱與搜尋

- 日文歌以日文原名為準；台灣有正式中文名時附在括號，例如「雪の華（雪花）」。
- `aliases` 供搜尋使用：中文譯名、羅馬拼音、歌手的台灣譯名。沒有正式譯名的歌使用意譯，只在搜尋命中時顯示。
- 搜尋會把日文新字體與正體字視為相同（恋＝戀、残響＝殘響），平假名與片假名互通，羅馬拼音長短音皆可。

## 因 Feat 規則未收錄

若要放寬規則，以下是影響最大的歌，依熱度排列。

**英文**：See You Again (feat. Charlie Puth) / Wiz Khalifa、Havana (feat. Young Thug) / Camila Cabello、Umbrella (feat. JAŸ-Z) / Rihanna、Yeah! (feat. Lil Jon & Ludacris) / Usher、Closer (feat. Halsey) / The Chainsmokers、Sugar (feat. Nicki Minaj) [Remix] / Maroon 5、Love The Way You Lie (feat. Rihanna) / Eminem、DJ Got Us Fallin' in Love (feat. Pitbull) / Usher、Payphone (feat. Wiz Khalifa) / Maroon 5、We Don’t Talk Anymore (feat. Selena Gomez) / Charlie Puth、Baby (feat. Ludacris) / Justin Bieber、Party Rock Anthem (feat. Lauren Bennett & Goonrock) / LMFAO、Don't Let Me Down (feat. Daya) / The Chainsmokers、Peaches (feat. Daniel Caesar & GIVĒON) / Justin Bieber、Outside (feat. Ellie Goulding) / Calvin Harris、The Monster (feat. Rihanna) / Eminem、Smack That (feat. Eminem) / Akon、Just Dance (feat. Colby O'Donis) / Lady Gaga、Rocketeer (feat. Ryan Tedder) / Far East Movement、The Ocean (feat. Shy Martin) / Mike Perry、Telephone (feat. Beyoncé) / Lady Gaga、Let Me Love You (feat. Justin Bieber) / DJ Snake、Symphony (feat. Zara Larsson) / Clean Bandit、Work from Home (feat. Ty Dolla $ign) / Fifth Harmony、Rain Over Me (feat. Marc Anthony) / Pitbull、Lighters (feat. Bruno Mars) / Bad Meets Evil、Let Me Go (feat. Chad Kroeger) / Avril Lavigne、So Far Away (feat. Jamie Scott & Romy Dya) / Martin Garrix, David Guetta、Problem (feat. Iggy Azalea) / Ariana Grande、Here With Me (feat. CHVRCHES) / Marshmello、Where'd You Go (feat. Holly Brook & Jonah Matranga) / Fort Minor、All We Know (feat. Phoebe Ryan) / The Chainsmokers、I Wanna Love You (feat. Akon) / Akon、Beautiful (feat. Colby O'Donis & Kardinal Offishall) / Akon、Beauty and a Beat (feat. Nicki Minaj) / Justin Bieber、Give Me Everything (feat. Nayer) / Pitbull、Coming Home (feat. Skylar Grey) / Diddy - Dirty Money、Girls On the Dance Floor (feat. Stereotypes) / Far East Movement、Different World (feat. CORSAK) / Alan Walker, K-391, Sofia Carson、Uptown Funk (feat. Bruno Mars) / Mark Ronson feat. Bruno Mars、Cold Water (feat. Justin Bieber & MØ) / MAJOR LAZER、Tired (feat. Gavin James) / Alan Walker、Solo (feat. Demi Lovato) / Clean Bandit、Fortnight (feat. Post Malone) / Taylor Swift、Empire State Of Mind (feat. Alicia Keys) / JAŸ-Z、Party People (feat. Fergie) / Nelly、Don't Wanna Know (feat. Kendrick Lamar) / Maroon 5、4 Minutes (feat. Justin Timberlake & Timbaland) / Madonna

**日文**：そばにいるね (feat. SoulJa) / 青山テルマ、勇者的浪漫 (feat. 中孝介) / KANO 電影原聲帶、ReawakeR (feat. Felix of Stray Kids) / LiSA、すずめ (feat. 十明) / RADWIMPS、Sayonara feat. SpeXial / 濱崎 步、WITHOUT U feat. 4Minute / Aoyama Thelma、可愛くてごめん (feat. かぴ) / HoneyWorks、One Day (feat. 加藤ミリヤ,AI) / Aoyama Thelma、Avid (feat. mizuki) / SawanoHiroyuki[nZk]、祝祭 (feat. 三浦透子) / RADWIMPS、Decision (feat. Tyler Carter) / ONE OK ROCK、Go Go Chan!! (feat. Yozoh) / 咖啡王子一號店電視原聲帶、はなさないでよ feat. 青山テルマ / SoulJa、from the edge (feat. LiSA) / FictionJunction、君とうたう歌 (feat. 櫻井ユキノ) / TENBLANK、ありふれた世界の果てに (feat. Awich, CHICO CARLITO, ONE OK ROCK & Paledusk) / yao

## Apple 沒有提供原版試聽

7 rings、thank u, next（Ariana Grande）；Wish You Were Here、My Happy Ending、Don't Tell Me（Avril Lavigne）；Paparazzi（Lady Gaga）；S&M（Rihanna）；FRIENDS（Marshmello & Anne-Marie）；All Falls Down、On My Way（Alan Walker）；安室奈美惠全部歌曲。

## 英文 2000–2009

| # | 歌名 | 歌手 | 年份 | 主唱 |
| ---: | --- | --- | ---: | --- |
| 1 | Love Story | Taylor Swift | 2008 | 女聲 |
| 2 | This Love | Maroon 5 | 2002 | 男聲 |
| 3 | I'm Yours | Jason Mraz | 2008 | 男聲 |
| 4 | What I've Done | LINKIN PARK | 2007 | 男聲 |
| 5 | Bad Day | Daniel Powter | 2005 | 男聲 |
| 6 | Free Loop | Daniel Powter | 2005 | 男聲 |
| 7 | Nothin' On You | B.o.B | 2009 | 男聲 |
| 8 | Poker Face | Lady Gaga | 2008 | 女聲 |
| 9 | Bye Bye | Mariah Carey | 2008 | 女聲 |
| 10 | It's My Life | Bon Jovi | 2000 | 男聲 |
| 11 | Numb | LINKIN PARK | 2003 | 男聲 |
| 12 | Bad Romance | Lady Gaga | 2009 | 女聲 |
| 13 | Way Back Into Love | Hugh Grant & Haley Bennett | 2007 | 合唱 |
| 14 | Right Now (Na Na Na) | Akon | 2008 | 男聲 |
| 15 | TiK ToK | Kesha | 2009 | 女聲 |
| 16 | Bleeding Love | Leona Lewis | 2007 | 女聲 |
| 17 | I Stay In Love | Mariah Carey | 2008 | 女聲 |
| 18 | Boom Boom Pow | Black Eyed Peas | 2009 | 合唱 |
| 19 | Because of You | Kelly Clarkson | 2004 | 女聲 |
| 20 | Believe Me | Fort Minor | 2005 | 男聲 |
| 21 | When You're Gone | Avril Lavigne | 2007 | 女聲 |
| 22 | New Divide | LINKIN PARK | 2009 | 男聲 |
| 23 | Given Up | LINKIN PARK | 2007 | 男聲 |
| 24 | Leave Out All the Rest | LINKIN PARK | 2007 | 男聲 |
| 25 | My Humps | Black Eyed Peas | 2005 | 女聲 |
| 26 | 3 | Britney Spears | 2009 | 女聲 |
| 27 | Monster | Lady Gaga | 2009 | 女聲 |
| 28 | Girlfriend | Avril Lavigne | 2007 | 女聲 |
| 29 | Touch My Body | Mariah Carey | 2008 | 女聲 |
| 30 | Better In Time | Leona Lewis | 2007 | 女聲 |
| 31 | Yesterday | Leona Lewis | 2007 | 女聲 |
| 32 | One Time | Justin Bieber | 2009 | 男聲 |
| 33 | Keep You Much Longer | Akon | 2008 | 男聲 |
| 34 | Bleed It Out | LINKIN PARK | 2007 | 男聲 |
| 35 | Song 6 | Daniel Powter | 2005 | 男聲 |
| 36 | Don't Cha | The Pussycat Dolls & Busta Rhymes | 2005 | 女聲 |
| 37 | LoveGame | Lady Gaga | 2008 | 女聲 |
| 38 | Dragostea Din Tei | Haiducii | 2003 | 女聲 |
| 39 | Sorry, Blame It On Me | Akon | 2006 | 男聲 |
| 40 | I Gotta Feeling | Black Eyed Peas | 2009 | 合唱 |
| 41 | Makes Me Wonder | Maroon 5 | 2007 | 男聲 |
| 42 | Stars Are Blind | Paris Hilton | 2006 | 女聲 |
| 43 | Alejandro | Lady Gaga | 2009 | 女聲 |
| 44 | London Bridge | Fergie | 2006 | 女聲 |
| 45 | Whole World Around | Daniel Powter | 2006 | 男聲 |
| 46 | Tokyo Drift | Teriyaki Boyz | 2006 | 男聲 |
| 47 | If I Were a Boy | Beyoncé | 2008 | 女聲 |
| 48 | Best of Me | Daniel Powter | 2008 | 男聲 |
| 49 | Inconsolable | Backstreet Boys | 2007 | 男聲 |
| 50 | Take A Bow | Rihanna | 2007 | 女聲 |
| 51 | Because of You | Ne-Yo | 2007 | 男聲 |
| 52 | Complicated | Avril Lavigne | 2002 | 女聲 |
| 53 | Bubbly | Colbie Caillat | 2007 | 女聲 |
| 54 | Wake Me Up When September Ends | Green Day | 2004 | 男聲 |
| 55 | Womanizer | Britney Spears | 2008 | 女聲 |
| 56 | You Don't Know | Eminem, 50 Cent, Ca$his & Lloyd Banks | 2006 | 男聲 |
| 57 | Buttons | The Pussycat Dolls | 2005 | 女聲 |
| 58 | Obsessed | Mariah Carey | 2009 | 女聲 |
| 59 | Patience | Take That | 2006 | 男聲 |
| 60 | Don't Phunk With My Heart | Black Eyed Peas | 2005 | 合唱 |
| 61 | Gimme More | Britney Spears | 2007 | 女聲 |
| 62 | Whatever It Takes | Leona Lewis | 2007 | 女聲 |
| 63 | Apologize | OneRepublic | 2006 | 男聲 |
| 64 | Hung Up | Madonna | 2005 | 女聲 |
| 65 | All About Us | t.A.T.u. | 2005 | 女聲 |
| 66 | Bye Bye Bye | *NSYNC | 2000 | 男聲 |
| 67 | Breathless | Shayne Ward | 2007 | 男聲 |
| 68 | Fire Burning | Sean Kingston | 2009 | 男聲 |
| 69 | Lose My Breath | Destiny's Child | 2004 | 女聲 |
| 70 | Circus | Britney Spears | 2008 | 女聲 |
| 71 | Straight Through My Heart | Backstreet Boys | 2009 | 男聲 |
| 72 | You Raise Me Up | Westlife | 2005 | 男聲 |
| 73 | Don't Know Why | Norah Jones | 2002 | 女聲 |
| 74 | She Wolf | Shakira | 2009 | 女聲 |
| 75 | No Promises | Shayne Ward | 2005 | 男聲 |
| 76 | 21 Guns | Green Day | 2009 | 男聲 |
| 77 | SexyBack | Timbaland & Justin Timberlake | 2006 | 男聲 |
| 78 | Get Up | Ciara | 2006 | 女聲 |
| 79 | Home | Westlife | 2007 | 男聲 |
| 80 | Innocence | Avril Lavigne | 2007 | 女聲 |
| 81 | Beautiful Girls | Sean Kingston | 2007 | 男聲 |
| 82 | When You Tell Me That You Love Me (with Diana Ross) | Westlife | 2005 | 合唱 |
| 83 | The Rose | Westlife | 2006 | 男聲 |
| 84 | Everytime | Britney Spears | 2003 | 女聲 |
| 85 | We Weren't Born To Follow | Bon Jovi | 2009 | 男聲 |
| 86 | Speechless | Lady Gaga | 2009 | 女聲 |
| 87 | When I Grow Up | The Pussycat Dolls | 2008 | 女聲 |
| 88 | Fearless | Taylor Swift | 2008 | 女聲 |
| 89 | Wind It Up | Gwen Stefani | 2006 | 女聲 |
| 90 | Right Round | Flo Rida | 2009 | 男聲 |
| 91 | Reach Out | Take That | 2006 | 男聲 |
| 92 | That's My Goal | Shayne Ward | 2005 | 男聲 |
| 93 | Crank That | Soulja Boy | 2007 | 男聲 |
| 94 | Suspect | Daniel Powter | 2005 | 男聲 |
| 95 | Turn It Up | Paris Hilton | 2006 | 女聲 |
| 96 | Put Your Records On | Corinne Bailey Rae | 2006 | 女聲 |
| 97 | Baby By Me | 50 Cent | 2009 | 男聲 |
| 98 | Get the Feeling | The Dey | 2008 | 合唱 |
| 99 | Dani California | Red Hot Chili Peppers | 2006 | 男聲 |
| 100 | Lonely | Akon | 2004 | 男聲 |

## 英文 2010–2019

| # | 歌名 | 歌手 | 年份 | 主唱 |
| ---: | --- | --- | ---: | --- |
| 1 | Shape of You | Ed Sheeran | 2017 | 男聲 |
| 2 | Something Just Like This | The Chainsmokers & Coldplay | 2017 | 男聲 |
| 3 | Faded | Alan Walker | 2015 | 女聲 |
| 4 | Just the Way You Are | Bruno Mars | 2010 | 男聲 |
| 5 | Rolling In the Deep | Adele | 2010 | 女聲 |
| 6 | Señorita | Shawn Mendes & Camila Cabello | 2019 | 合唱 |
| 7 | Just a Dream | Nelly | 2010 | 男聲 |
| 8 | Perfect | Ed Sheeran | 2017 | 男聲 |
| 9 | Whistle | Flo Rida | 2012 | 男聲 |
| 10 | Call Me Maybe | Carly Rae Jepsen | 2011 | 女聲 |
| 11 | Love Yourself | Justin Bieber | 2015 | 男聲 |
| 12 | Someone Like You | Adele | 2011 | 女聲 |
| 13 | I Knew You Were Trouble | Taylor Swift | 2012 | 女聲 |
| 14 | Turn Around (5,4,3,2,1) | Flo Rida | 2010 | 男聲 |
| 15 | Someone You Loved | Lewis Capaldi | 2018 | 男聲 |
| 16 | Like a G6 | Far East Movement, The Cataracs & DEV | 2010 | 合唱 |
| 17 | Always Remember Us This Way | Lady Gaga | 2018 | 女聲 |
| 18 | We Found Love | Rihanna & Calvin Harris | 2011 | 女聲 |
| 19 | Despacito | Luis Fonsi & Daddy Yankee | 2017 | 男聲 |
| 20 | Counting Stars | OneRepublic | 2013 | 男聲 |
| 21 | Maps | Maroon 5 | 2014 | 男聲 |
| 22 | Shallow | Lady Gaga & Bradley Cooper | 2018 | 合唱 |
| 23 | We Are Never Ever Getting Back Together | Taylor Swift | 2012 | 女聲 |
| 24 | We Own It (Fast & Furious) | 2 Chainz & Wiz Khalifa | 2013 | 男聲 |
| 25 | Dance Monkey | Tones And I | 2019 | 女聲 |
| 26 | The Lazy Song | Bruno Mars | 2010 | 男聲 |
| 27 | Animals | Maroon 5 | 2014 | 男聲 |
| 28 | Grenade | Bruno Mars | 2010 | 男聲 |
| 29 | Dancing With Your Ghost | Sasha Alex Sloan | 2019 | 女聲 |
| 30 | Try | Colbie Caillat | 2014 | 女聲 |
| 31 | Let It Go | Idina Menzel | 2013 | 女聲 |
| 32 | Alone | Alan Walker | 2016 | 女聲 |
| 33 | Drenched | Wanting Qu | 2012 | 女聲 |
| 34 | bad guy | Billie Eilish | 2019 | 女聲 |
| 35 | Count On Me | Bruno Mars | 2010 | 男聲 |
| 36 | Worth It | Fifth Harmony | 2015 | 女聲 |
| 37 | New Thang | Redfoo | 2014 | 男聲 |
| 38 | Timber | Pitbull & Kesha | 2013 | 合唱 |
| 39 | Home | Diana Wang | 2016 | 女聲 |
| 40 | One More Night | Maroon 5 | 2012 | 男聲 |
| 41 | Cruel Summer | Taylor Swift | 2019 | 女聲 |
| 42 | Unstoppable | Sia | 2016 | 女聲 |
| 43 | Stay | Zedd & Alessia Cara | 2017 | 女聲 |
| 44 | This Is What You Came For | Calvin Harris & Rihanna | 2016 | 女聲 |
| 45 | The Spectre | Alan Walker | 2017 | 男聲 |
| 46 | Only Girl (In The World) | Rihanna | 2010 | 女聲 |
| 47 | I Really Like You | Carly Rae Jepsen | 2015 | 女聲 |
| 48 | Photograph | Ed Sheeran | 2014 | 男聲 |
| 49 | What the Hell | Avril Lavigne | 2011 | 女聲 |
| 50 | Born This Way | Lady Gaga | 2011 | 女聲 |
| 51 | Here's To Never Growing Up | Avril Lavigne | 2013 | 女聲 |
| 52 | Demons | Imagine Dragons | 2012 | 男聲 |
| 53 | What Do You Mean? | Justin Bieber | 2015 | 男聲 |
| 54 | Memories | Maroon 5 | 2019 | 男聲 |
| 55 | Roar | Katy Perry | 2013 | 女聲 |
| 56 | Die Young | Kesha | 2012 | 女聲 |
| 57 | Hello | Adele | 2015 | 女聲 |
| 58 | Set Fire to the Rain | Adele | 2011 | 女聲 |
| 59 | Sorry | Justin Bieber | 2015 | 男聲 |
| 60 | You and Me | Diana Wang | 2010 | 女聲 |
| 61 | Speechless (Full) | Naomi Scott | 2019 | 女聲 |
| 62 | Thinking Out Loud | Ed Sheeran | 2014 | 男聲 |
| 63 | A Thousand Years | Christina Perri | 2011 | 女聲 |
| 64 | Try Everything | Shakira | 2016 | 女聲 |
| 65 | We Can't Stop | Miley Cyrus | 2013 | 女聲 |
| 66 | Attention | Charlie Puth | 2017 | 男聲 |
| 67 | The Time (Dirty Bit) | Black Eyed Peas | 2010 | 合唱 |
| 68 | I Took a Pill In Ibiza | Mike Posner | 2015 | 男聲 |
| 69 | Stronger (What Doesn't Kill You) | Kelly Clarkson | 2011 | 女聲 |
| 70 | Sweet but Psycho | Ava Max | 2018 | 女聲 |
| 71 | One Call Away | Charlie Puth | 2015 | 男聲 |
| 72 | CAN'T STOP THE FEELING! | Justin Timberlake | 2016 | 男聲 |
| 73 | Love Me Like You Do | Ellie Goulding | 2015 | 女聲 |
| 74 | Not Afraid | Eminem | 2010 | 男聲 |
| 75 | Lost Stars | Adam Levine | 2014 | 男聲 |
| 76 | Older | Sasha Alex Sloan | 2018 | 女聲 |
| 77 | Baby Shark | Pinkfong | 2017 | 女聲 |
| 78 | Flashlight | Jessie J | 2015 | 女聲 |
| 79 | There for You | Martin Garrix & Troye Sivan | 2017 | 男聲 |
| 80 | Sing Me to Sleep | Alan Walker | 2016 | 女聲 |
| 81 | Darkside | Alan Walker, Au/Ra & Tomine Harket | 2018 | 合唱 |
| 82 | The Middle | Zedd, Maren Morris & Grey | 2018 | 女聲 |
| 83 | Salt | Ava Max | 2019 | 女聲 |
| 84 | Chandelier | Sia | 2014 | 女聲 |
| 85 | Paris | The Chainsmokers | 2017 | 男聲 |
| 86 | Pyramid | Charice | 2010 | 女聲 |
| 87 | You Da One | Rihanna | 2011 | 女聲 |
| 88 | On the Floor | Jennifer Lopez | 2011 | 女聲 |
| 89 | Judas | Lady Gaga | 2011 | 女聲 |
| 90 | Skyfall | Adele | 2012 | 女聲 |
| 91 | Mine | Taylor Swift | 2010 | 女聲 |
| 92 | Marry You | Bruno Mars | 2010 | 男聲 |
| 93 | In the Name of Love | Martin Garrix & Bebe Rexha | 2016 | 女聲 |
| 94 | A Sky Full of Stars | Coldplay | 2014 | 男聲 |
| 95 | BURN IT DOWN | LINKIN PARK | 2012 | 男聲 |
| 96 | 7 Years | Lukas Graham | 2015 | 男聲 |
| 97 | Head Above Water | Avril Lavigne | 2018 | 女聲 |
| 98 | Galway Girl | Ed Sheeran | 2017 | 男聲 |
| 99 | 10,000 Hours | Dan + Shay & Justin Bieber | 2019 | 男聲 |
| 100 | Perfect | One Direction | 2015 | 男聲 |

## 英文 2020–2029

| # | 歌名 | 歌手 | 年份 | 主唱 |
| ---: | --- | --- | ---: | --- |
| 1 | STAY | The Kid LAROI & Justin Bieber | 2021 | 男聲 |
| 2 | Stars Align | R3HAB & JOLIN蔡依林 | 2021 | 女聲 |
| 3 | Die With A Smile | Lady Gaga & Bruno Mars | 2024 | 合唱 |
| 4 | Shivers | Ed Sheeran | 2021 | 男聲 |
| 5 | 24/7, 365 | elijah woods | 2023 | 男聲 |
| 6 | Flowers | Miley Cyrus | 2023 | 女聲 |
| 7 | Zoo | Shakira | 2025 | 女聲 |
| 8 | Bad Habits | Ed Sheeran | 2021 | 男聲 |
| 9 | Like I Do | J.Tajor | 2022 | 男聲 |
| 10 | I Ain't Worried | OneRepublic | 2022 | 男聲 |
| 11 | BIRDS OF A FEATHER | Billie Eilish | 2024 | 女聲 |
| 12 | Hold My Hand | Lady Gaga | 2022 | 女聲 |
| 13 | Beautiful Things | Benson Boone | 2024 | 男聲 |
| 14 | Espresso | Sabrina Carpenter | 2024 | 女聲 |
| 15 | Abracadabra | Lady Gaga | 2025 | 女聲 |
| 16 | At My Worst | Pink Sweat$ | 2020 | 男聲 |
| 17 | drunk text | Henry Moodie | 2023 | 男聲 |
| 18 | Opalite | Taylor Swift | 2025 | 女聲 |
| 19 | Be Kind | Marshmello & Halsey | 2020 | 女聲 |
| 20 | The Fate of Ophelia | Taylor Swift | 2025 | 女聲 |
| 21 | Funny | Zedd & Jasmine Thompson | 2020 | 女聲 |
| 22 | blue | yung kai | 2024 | 男聲 |
| 23 | Beautiful Mistakes | Maroon 5 & Megan Thee Stallion | 2021 | 合唱 |
| 24 | luther | Kendrick Lamar | 2024 | 合唱 |
| 25 | Dai Dai | Shakira & Burna Boy | 2026 | 合唱 |
| 26 | Easy On Me | Adele | 2021 | 女聲 |
| 27 | Training Season | Dua Lipa | 2024 | 女聲 |
| 28 | I Don't Wanna Wait | David Guetta & OneRepublic | 2024 | 男聲 |
| 29 | Yummy | Justin Bieber | 2020 | 男聲 |
| 30 | iPad | The Chainsmokers | 2022 | 男聲 |
| 31 | Afterglow | Ed Sheeran | 2020 | 男聲 |
| 32 | All 4 Nothing (I'm So In Love) | LAUV | 2022 | 男聲 |
| 33 | Eyes Closed | Ed Sheeran | 2023 | 男聲 |
| 34 | Sour Candy | Lady Gaga & BLACKPINK | 2020 | 女聲 |
| 35 | Leave The Door Open | Silk Sonic, Bruno Mars & Anderson .Paak | 2021 | 男聲 |
| 36 | Paint The Town Red | Doja Cat | 2023 | 女聲 |
| 37 | Love U Like That | LAUV | 2023 | 男聲 |
| 38 | Stuck with U | Ariana Grande & Justin Bieber | 2020 | 合唱 |
| 39 | pick up the phone | Henry Moodie | 2023 | 男聲 |
| 40 | hate that i made you love me | Ariana Grande | 2026 | 女聲 |
| 41 | Light Switch | Charlie Puth | 2022 | 男聲 |
| 42 | I Knew It, I Knew You | Taylor Swift | 2026 | 女聲 |
| 43 | Physical | Dua Lipa | 2020 | 女聲 |
| 44 | Hold On | Justin Bieber | 2021 | 男聲 |
| 45 | greedy | Tate McRae | 2023 | 女聲 |
| 46 | That's Hilarious | Charlie Puth | 2022 | 男聲 |
| 47 | Nobody (from Kaiju No. 8) | OneRepublic | 2024 | 男聲 |
| 48 | High | The Chainsmokers | 2022 | 男聲 |
| 49 | willow | Taylor Swift | 2020 | 女聲 |
| 50 | Anyone | Justin Bieber | 2021 | 男聲 |
| 51 | Anti-Hero | Taylor Swift | 2022 | 女聲 |
| 52 | I Just Might | Bruno Mars | 2026 | 男聲 |
| 53 | What Was I Made For? | Billie Eilish | 2023 | 女聲 |
| 54 | Lonely | Justin Bieber & benny blanco | 2020 | 男聲 |
| 55 | The Joker And The Queen | Ed Sheeran | 2021 | 男聲 |
| 56 | Hey Hello | Peder Elias & CHA Eun-woo | 2024 | 男聲 |
| 57 | Kings & Queens | Ava Max | 2020 | 女聲 |
| 58 | Rain On Me | Lady Gaga & Ariana Grande | 2020 | 女聲 |
| 59 | Celestial | Ed Sheeran | 2022 | 男聲 |
| 60 | DON'T YOU WORRY | Black Eyed Peas, Shakira & David Guetta | 2022 | 合唱 |
| 61 | Break My Heart | Dua Lipa | 2020 | 女聲 |
| 62 | positions | Ariana Grande | 2020 | 女聲 |
| 63 | Monster | Shawn Mendes & Justin Bieber | 2020 | 男聲 |
| 64 | Equal in the Darkness | STEVE AOKI, JOLIN蔡依林 & MAX | 2021 | 合唱 |
| 65 | I Love U | The Chainsmokers | 2022 | 男聲 |
| 66 | Better Alone | Peder Elias | 2022 | 男聲 |
| 67 | Lost Without You | Kygo & Dean Lewis | 2022 | 男聲 |
| 68 | I Don’t Think That I Like Her | Charlie Puth | 2022 | 男聲 |
| 69 | Smells Like Me | Charlie Puth | 2022 | 男聲 |
| 70 | Patient Zero | Taylor Swift | 2026 | 女聲 |
| 71 | Tell A Son | Peder Elias | 2022 | 男聲 |
| 72 | The Way You Felt | Alec Benjamin | 2021 | 男聲 |
| 73 | Bad Decisions | benny blanco, BTS & Snoop Dogg | 2022 | 男聲 |
| 74 | 34+35 | Ariana Grande | 2020 | 女聲 |
| 75 | Broken Glass | Kygo & Kim Petras | 2020 | 女聲 |
| 76 | Running Out of Roses | Alan Walker & Jamie Miller | 2021 | 男聲 |
| 77 | Numb | Marshmello & Khalid | 2022 | 男聲 |
| 78 | Lighthouse | Peder Elias | 2022 | 男聲 |
| 79 | we can't be friends (wait for your love) | Ariana Grande | 2024 | 女聲 |
| 80 | petal | Ariana Grande | 2026 | 女聲 |
| 81 | Girlfriend | Charlie Puth | 2020 | 男聲 |
| 82 | Stupid Love | Lady Gaga | 2020 | 女聲 |
| 83 | Make You Say | Zedd, Maren Morris & BEAUZ | 2022 | 女聲 |
| 84 | Don’t Wake Me Up | Jonas Blue & Why Don't We | 2022 | 男聲 |
| 85 | Man On The Moon | Alan Walker & Benjamin Ingrosso | 2021 | 男聲 |
| 86 | Kids Again | Sam Smith | 2020 | 男聲 |
| 87 | DAISIES | Justin Bieber | 2025 | 男聲 |
| 88 | CHANEL | Tyla | 2025 | 女聲 |
| 89 | Lift Me Up | Rihanna | 2022 | 女聲 |
| 90 | Home | Charlie Puth & Hikaru Utada | 2026 | 合唱 |
| 91 | When You're Gone | Shawn Mendes | 2022 | 男聲 |
| 92 | feelslikeimfallinginlove | Coldplay | 2024 | 男聲 |
| 93 | Sunroof | Nicky Youre & hey daisy | 2021 | 男聲 |
| 94 | Heading Home | Alan Walker & Ruben | 2020 | 男聲 |
| 95 | Nobody's Love | Maroon 5 | 2020 | 男聲 |
| 96 | TRUSTFALL | P!nk | 2023 | 女聲 |
| 97 | Break My Heart | JC Stewart | 2021 | 男聲 |
| 98 | I Dare You | Kelly Clarkson | 2020 | 女聲 |
| 99 | Sway My Way | R3HAB & Amy Shark | 2022 | 女聲 |
| 100 | When I Get There | P!nk | 2023 | 女聲 |

## 日文 2000–2009

| # | 歌名 | 歌手 | 年份 | 主唱 |
| ---: | --- | --- | ---: | --- |
| 1 | 雪の華（雪花） | 中島美嘉 | 2003 | 女聲 |
| 2 | 逢いたくていま（再見你一次） | MISIA | 2009 | 女聲 |
| 3 | 涙そうそう（淚光閃閃） | 夏川りみ | 2001 | 女聲 |
| 4 | ブルーバード（青鳥） | いきものがかり | 2008 | 女聲 |
| 5 | プラネタリウム（星象儀） | 大塚愛 | 2005 | 女聲 |
| 6 | Everything | MISIA | 2000 | 女聲 |
| 7 | キセキ（奇蹟） | GReeeeN | 2008 | 男聲 |
| 8 | GLAMOROUS SKY | 中島美嘉 | 2005 | 女聲 |
| 9 | タイヨウのうた（太陽之歌） | 沢尻エリカ | 2006 | 女聲 |
| 10 | heavenly days | 新垣結衣 | 2007 | 女聲 |
| 11 | 桜色舞うころ（櫻花紛飛時） | 中島美嘉 | 2005 | 女聲 |
| 12 | Get Up & Move!! | 倖田來未 | 2006 | 女聲 |
| 13 | Stay with me | 沢尻エリカ | 2006 | 女聲 |
| 14 | Only Human | K | 2005 | 男聲 |
| 15 | HEAVEN | 浜崎あゆみ | 2005 | 女聲 |
| 16 | JEWEL | 浜崎あゆみ | 2006 | 女聲 |
| 17 | 三日月 | 絢香 | 2006 | 女聲 |
| 18 | HEART STATION | 宇多田ヒカル | 2008 | 女聲 |
| 19 | Flavor Of Life | 宇多田ヒカル | 2007 | 女聲 |
| 20 | ONE WAY | 青山テルマ | 2007 | 女聲 |
| 21 | Prisoner Of Love | 宇多田ヒカル | 2008 | 女聲 |
| 22 | My Beginning | 青山テルマ | 2008 | 女聲 |
| 23 | それぞれに（各自遠颺） | 中孝介 | 2006 | 男聲 |
| 24 | Cherish | 大塚愛 | 2005 | 女聲 |
| 25 | さくらんぼ（櫻桃） | 大塚愛 | 2003 | 女聲 |
| 26 | Startin' | 浜崎あゆみ | 2006 | 女聲 |
| 27 | 明日晴れるかな（明天好天氣） | 桑田佳祐 | 2007 | 男聲 |
| 28 | 大好きだよ。（好愛你） | 大塚愛 | 2004 | 女聲 |
| 29 | 赤い糸 | 新垣結衣 | 2008 | 女聲 |
| 30 | SMILY | 大塚愛 | 2005 | 女聲 |
| 31 | Secret | 浜崎あゆみ | 2007 | 女聲 |
| 32 | 恋しよう♪（愛我） | リア・ディゾン | 2007 | 女聲 |
| 33 | I Believe | 絢香 | 2006 | 女聲 |
| 34 | BLUE BIRD | 浜崎あゆみ | 2006 | 女聲 |
| 35 | Happiness | 青山テルマ | 2009 | 女聲 |
| 36 | 何度も | 青山テルマ | 2008 | 女聲 |
| 37 | LIFE | 中島美嘉 | 2007 | 女聲 |
| 38 | そばにいて...（伴我左右） | MISIA | 2007 | 女聲 |
| 39 | 恋愛写真 | 大塚愛 | 2006 | 女聲 |
| 40 | Dearest | 浜崎あゆみ | 2001 | 女聲 |
| 41 | ORION | 中島美嘉 | 2008 | 女聲 |
| 42 | Beautiful World | 宇多田ヒカル | 2007 | 女聲 |
| 43 | おくりびと（送行者） | AI | 2008 | 女聲 |
| 44 | Stay Gold | 宇多田ヒカル | 2008 | 女聲 |
| 45 | 明日がくるなら (with JAY'ED)（如果還會有明天） | JUJU | 2009 | 合唱 |
| 46 | 忘れないよ | 青山テルマ | 2009 | 女聲 |
| 47 | HOME | 清水翔太 | 2008 | 男聲 |
| 48 | 大っきらい でもありがと | 青山テルマ | 2008 | 女聲 |
| 49 | 粉雪 | レミオロメン | 2005 | 男聲 |
| 50 | ANY LOVE | MISIA | 2007 | 女聲 |
| 51 | 深い森（深邃森林） | Do As Infinity | 2001 | 女聲 |
| 52 | Ti Amo | EXILE | 2008 | 男聲 |
| 53 | 約束の翼（天使之翼） | MISIA | 2008 | 女聲 |
| 54 | 愛してる（我愛你） | 中島美嘉 | 2003 | 女聲 |
| 55 | Destiny -太陽の花- | 島谷ひとみ | 2006 | 女聲 |
| 56 | 虹 | Aqua Timez | 2008 | 男聲 |
| 57 | piece | 新垣結衣 | 2009 | 女聲 |
| 58 | 絆（羈絆） | 中孝介 | 2008 | 男聲 |
| 59 | EXIT | EXILE | 2005 | 男聲 |
| 60 | Yesterday & Today | Do As Infinity | 2000 | 女聲 |
| 61 | 最愛 | KOH+ | 2008 | 女聲 |
| 62 | 空はまるで（天空的模樣） | MONKEY MAJIK | 2007 | 男聲 |
| 63 | you | 倖田來未 | 2005 | 女聲 |
| 64 | Endless Story | 伊藤由奈 | 2005 | 女聲 |
| 65 | おかえり | 絢香 | 2008 | 女聲 |
| 66 | 春 | 中孝介 | 2008 | 男聲 |
| 67 | Kiss & Cry | 宇多田ヒカル | 2007 | 女聲 |
| 68 | うつし絵（浮世繪） | 新垣結衣 | 2009 | 女聲 |
| 69 | 千の夜をこえて（夜夜夜夜） | Aqua Timez | 2006 | 男聲 |
| 70 | Oasis | Do As Infinity | 2000 | 女聲 |
| 71 | 夢のうた（悲夢之歌） | 倖田來未 | 2006 | 女聲 |
| 72 | Brave vibration | 土屋アンナ | 2009 | 女聲 |
| 73 | 影 | 柴咲コウ | 2006 | 女聲 |
| 74 | FREE | ERIKA | 2007 | 女聲 |
| 75 | Show Girl | 倖田來未 | 2009 | 女聲 |
| 76 | イケナイ太陽（太陽無用） | ORANGE RANGE | 2007 | 男聲 |
| 77 | 小さな恋のうた | 新垣結衣 | 2009 | 女聲 |
| 78 | Good-bye days | YUI | 2006 | 女聲 |
| 79 | L・O・V・E U | リア・ディゾン | 2007 | 女聲 |
| 80 | Lovers Again | EXILE | 2007 | 男聲 |
| 81 | ふたつの唇（兩人的唇） | EXILE | 2009 | 男聲 |
| 82 | 夢を味方に（夢的夥伴） | 絢香 | 2009 | 女聲 |
| 83 | HANABI | Mr.Children | 2008 | 男聲 |
| 84 | あいたい | 新垣結衣 | 2008 | 女聲 |
| 85 | Velonica | Aqua Timez | 2009 | 男聲 |
| 86 | Picture Perfect | Monkey Majik + m-flo | 2007 | 男聲 |
| 87 | ここにしか咲かない花（只在這裡盛開的花） | コブクロ | 2005 | 男聲 |
| 88 | AROUND THE WORLD | 鈴木亜美 | 2005 | 女聲 |
| 89 | I'll be | YUI | 2007 | 女聲 |
| 90 | Rumble Fish | Do As Infinity | 2000 | 女聲 |
| 91 | きみの て（你的手） | Every Little Thing | 2005 | 女聲 |
| 92 | 陽のあたる坂道（陽光斜坡） | Do As Infinity | 2002 | 女聲 |
| 93 | 蕾 | コブクロ | 2007 | 男聲 |
| 94 | 夏夕空 | 中孝介 | 2008 | 男聲 |
| 95 | ただ...逢いたくて | EXILE | 2005 | 男聲 |
| 96 | Your eyes only ~曖昧なぼくの輪郭~（我曖昧的輪廓） | EXILE | 2001 | 男聲 |
| 97 | モノクロのキス（黑白之吻） | シド | 2008 | 男聲 |
| 98 | 流星群 | 鬼束ちひろ | 2002 | 女聲 |
| 99 | かたちあるもの | 柴咲コウ | 2004 | 女聲 |
| 100 | DRINK IT DOWN | L'Arc-en-Ciel | 2008 | 男聲 |

## 日文 2010–2019

| # | 歌名 | 歌手 | 年份 | 主唱 |
| ---: | --- | --- | ---: | --- |
| 1 | 打上花火 | DAOKO×米津玄師 | 2017 | 合唱 |
| 2 | Lemon | 米津玄師 | 2018 | 男聲 |
| 3 | First Love | JUJU | 2010 | 女聲 |
| 4 | Wherever you are | ONE OK ROCK | 2010 | 男聲 |
| 5 | 紅蓮華 | LiSA | 2019 | 女聲 |
| 6 | The Beginning | ONE OK ROCK | 2012 | 男聲 |
| 7 | if | 西野カナ | 2010 | 女聲 |
| 8 | 会いたくて 会いたくて（好想見你 好想見你） | 西野カナ | 2010 | 女聲 |
| 9 | 夜に駆ける | YOASOBI | 2019 | 女聲 |
| 10 | Clock Strikes | ONE OK ROCK | 2013 | 男聲 |
| 11 | 完全感覚Dreamer | ONE OK ROCK | 2010 | 男聲 |
| 12 | 前前前世 | RADWIMPS | 2016 | 男聲 |
| 13 | ストーリー | シェネル | 2012 | 女聲 |
| 14 | LOSER | 米津玄師 | 2016 | 男聲 |
| 15 | C.h.a.o.s.m.y.t.h. | ONE OK ROCK | 2011 | 男聲 |
| 16 | なんでもないや | RADWIMPS | 2016 | 男聲 |
| 17 | 恋 | 星野源 | 2016 | 男聲 |
| 18 | Re:make | ONE OK ROCK | 2011 | 男聲 |
| 19 | 夢灯籠 | RADWIMPS | 2016 | 男聲 |
| 20 | 僕が死のうと思ったのは（曾經我也想過一了百了） | 中島美嘉 | 2013 | 女聲 |
| 21 | 極楽浄土 | GARNiDELiA | 2015 | 女聲 |
| 22 | スパークル | RADWIMPS | 2016 | 男聲 |
| 23 | Ref:rain | Aimer | 2018 | 女聲 |
| 24 | トリセツ（戀愛使用說明） | 西野カナ | 2015 | 女聲 |
| 25 | ようかい体操第一（妖怪體操第一） | Dream5 | 2014 | 女聲 |
| 26 | 渡月橋 〜君 想ふ〜（渡月橋 想念你） | 倉木麻衣 | 2017 | 女聲 |
| 27 | 紅蓮の弓矢（紅蓮的弓箭） | Linked Horizon | 2013 | 男聲 |
| 28 | Pretender | Official髭男dism | 2019 | 男聲 |
| 29 | Liar | ONE OK ROCK | 2010 | 男聲 |
| 30 | 生きていたんだよな（曾經活著啊） | あいみょん | 2016 | 女聲 |
| 31 | No.1 | 西野カナ | 2015 | 女聲 |
| 32 | アイシテル | シェネル | 2013 | 女聲 |
| 33 | 明日への手紙（給明日的信箋） | 手嶌葵 | 2014 | 女聲 |
| 34 | マリーゴールド（金盞花） | あいみょん | 2018 | 女聲 |
| 35 | ハナミズキ | 新垣結衣 | 2010 | 女聲 |
| 36 | TOKYO GIRL | Perfume | 2017 | 女聲 |
| 37 | Best Friend | 西野カナ | 2010 | 女聲 |
| 38 | INNOCENCE | 藍井エイル | 2012 | 女聲 |
| 39 | 千本桜 | 和楽器バンド | 2014 | 女聲 |
| 40 | Distance | 西野カナ | 2011 | 女聲 |
| 41 | たとえ どんなに…（就算） | 西野カナ | 2011 | 女聲 |
| 42 | ヒカリヘ（朝著光前進） | miwa | 2012 | 女聲 |
| 43 | Sunshine Girl | moumoon | 2010 | 女聲 |
| 44 | Happiness | シェネル | 2014 | 女聲 |
| 45 | 愛にできることはまだあるかい | RADWIMPS | 2019 | 男聲 |
| 46 | The GIFT | 浜崎あゆみ | 2015 | 女聲 |
| 47 | unlasting | LiSA | 2019 | 女聲 |
| 48 | orion | 米津玄師 | 2017 | 男聲 |
| 49 | Heartache | ONE OK ROCK | 2015 | 男聲 |
| 50 | グランドエスケープ | RADWIMPS | 2019 | 合唱 |
| 51 | 灰色と青 | 米津玄師 & 菅田将暉 | 2017 | 男聲 |
| 52 | crossing field | LiSA | 2012 | 女聲 |
| 53 | まちがいさがし（找錯遊戲） | 菅田将暉 | 2019 | 男聲 |
| 54 | 今夜このまま（今夜就這樣） | あいみょん | 2018 | 女聲 |
| 55 | Strong Heart | 倉木麻衣 | 2011 | 女聲 |
| 56 | Catch the Moment | LiSA | 2017 | 女聲 |
| 57 | もしも運命の人がいるのなら（如果有命中註定之人的話） | 西野カナ | 2015 | 女聲 |
| 58 | Flamingo | 米津玄師 | 2018 | 男聲 |
| 59 | カタオモイ（單戀） | Aimer | 2016 | 女聲 |
| 60 | ADAMAS | LiSA | 2018 | 女聲 |
| 61 | 白い季節（白色季節） | MISIA | 2015 | 女聲 |
| 62 | 心做し | 暁音 | 2017 | 女聲 |
| 63 | 海の幽霊（海之幽靈） | 米津玄師 | 2019 | 男聲 |
| 64 | summertime | cinnamons×evening cinema | 2017 | 女聲 |
| 65 | First Love | May J. | 2013 | 女聲 |
| 66 | Love song | 浜崎あゆみ | 2010 | 女聲 |
| 67 | ヘビーローテーション | AKB48 | 2010 | 女聲 |
| 68 | 初恋 | 宇多田ヒカル | 2018 | 女聲 |
| 69 | 恋は終わらないずっと（停不了的愛） | MISIA | 2012 | 女聲 |
| 70 | シルエット | KANA-BOON | 2014 | 男聲 |
| 71 | Wake up! | AAA | 2014 | 合唱 |
| 72 | 大丈夫 | RADWIMPS | 2019 | 男聲 |
| 73 | 好きな人がいること（有了喜歡的人） | JY | 2016 | 女聲 |
| 74 | ビリーヴ | シェネル | 2012 | 女聲 |
| 75 | 明日世界が終わるなら（世界末日前） | 中島美嘉 | 2012 | 女聲 |
| 76 | 好きで、好きで、好きで。（好愛好愛你） | 倖田來未 | 2010 | 女聲 |
| 77 | 恋に恋して（為戀而愛） | 倉木麻衣 | 2012 | 女聲 |
| 78 | ピースサイン | 米津玄師 | 2017 | 男聲 |
| 79 | にじいろ（虹色） | 絢香 | 2014 | 女聲 |
| 80 | YOU & I | 清水翔太 | 2011 | 男聲 |
| 81 | 君が好きだと叫びたい | D-51 | 2015 | 男聲 |
| 82 | まっしろ（白皚） | ビッケブランカ | 2018 | 男聲 |
| 83 | another day*another world | 倉木麻衣 | 2012 | 女聲 |
| 84 | トイレの神様 | 植村花菜 | 2010 | 女聲 |
| 85 | やさしくなりたい（想要變得溫柔） | 斉藤和義 | 2011 | 男聲 |
| 86 | ずっと。 | 青山テルマ | 2011 | 女聲 |
| 87 | 風は吹いている（風正在吹） | AKB48 | 2011 | 女聲 |
| 88 | にんじゃりばんばん | きゃりーぱみゅぱみゅ | 2012 | 女聲 |
| 89 | So Beautiful | May J. | 2014 | 女聲 |
| 90 | キミを忘れないよ（無法忘記你） | 大原櫻子 | 2015 | 女聲 |
| 91 | Eternal | 赤西仁 | 2011 | 男聲 |
| 92 | 愛を止めないで（不要停止愛我） | 倖田來未 | 2011 | 女聲 |
| 93 | 進め、たまに逃げても（前進吧就算有時會逃跑） | チャラン・ポ・ランタン | 2016 | 女聲 |
| 94 | 白日 | King Gnu | 2019 | 男聲 |
| 95 | Beautiful Day | ビビアン・スー | 2010 | 女聲 |
| 96 | Hello, shooting-star | moumoon | 2015 | 女聲 |
| 97 | 自由の翼（自由的翅膀） | Linked Horizon | 2013 | 男聲 |
| 98 | 美しき残酷な世界（美麗殘酷的世界） | 日笠陽子 | 2013 | 女聲 |
| 99 | Magic of Love | Perfume | 2013 | 女聲 |
| 100 | レーザービーム | Perfume | 2011 | 女聲 |

## 日文 2020–2029

| # | 歌名 | 歌手 | 年份 | 主唱 |
| ---: | --- | --- | ---: | --- |
| 1 | 群青 | YOASOBI | 2020 | 女聲 |
| 2 | たぶん | YOASOBI | 2020 | 女聲 |
| 3 | 怪物 | YOASOBI | 2021 | 女聲 |
| 4 | 炎 | LiSA | 2020 | 女聲 |
| 5 | アイドル | YOASOBI | 2023 | 女聲 |
| 6 | 優しい彗星 | YOASOBI | 2021 | 女聲 |
| 7 | NIGHT DANCER | imase | 2022 | 男聲 |
| 8 | ドライフラワー | 優里 | 2020 | 男聲 |
| 9 | あの夢をなぞって | YOASOBI | 2020 | 女聲 |
| 10 | ハルジオン | YOASOBI | 2020 | 女聲 |
| 11 | 残響散歌 | Aimer | 2021 | 女聲 |
| 12 | もう少しだけ | YOASOBI | 2021 | 女聲 |
| 13 | 祝福 | YOASOBI | 2022 | 女聲 |
| 14 | 勇者 | YOASOBI | 2023 | 女聲 |
| 15 | SPECIALZ | King Gnu | 2023 | 男聲 |
| 16 | 晩餐歌 | tuki. | 2023 | 女聲 |
| 17 | Bling-Bang-Bang-Born | Creepy Nuts | 2024 | 男聲 |
| 18 | フレグランス | 茉ひる & RINZO | 2023 | 合唱 |
| 19 | ベテルギウス | 優里 | 2021 | 男聲 |
| 20 | 廻廻奇譚 | Eve | 2020 | 男聲 |
| 21 | 晴る | ヨルシカ | 2024 | 女聲 |
| 22 | IRIS OUT | 米津玄師 | 2025 | 男聲 |
| 23 | 新時代 | Ado | 2022 | 女聲 |
| 24 | 革命道中（革命途中） | アイナ・ジ・エンド | 2025 | 女聲 |
| 25 | KICK BACK | 米津玄師 | 2022 | 男聲 |
| 26 | 唱 | Ado | 2023 | 女聲 |
| 27 | オレンジ | SPYAIR | 2024 | 男聲 |
| 28 | I LOVE... | Official髭男dism | 2020 | 男聲 |
| 29 | 逆夢 | King Gnu | 2021 | 男聲 |
| 30 | 青のすみか | キタニタツヤ | 2023 | 男聲 |
| 31 | 悪魔の子 | ヒグチアイ | 2022 | 女聲 |
| 32 | JANE DOE | 米津玄師 & 宇多田ヒカル | 2025 | 合唱 |
| 33 | 絆ノ奇跡 | MAN WITH A MISSION & milet | 2023 | 合唱 |
| 34 | odoriko | Vaundy | 2021 | 男聲 |
| 35 | 好きだから。 | 『ユイカ』 | 2021 | 女聲 |
| 36 | 喜劇 | 星野源 | 2022 | 男聲 |
| 37 | 逆光 | Ado | 2022 | 女聲 |
| 38 | 地球儀 | 米津玄師 | 2023 | 男聲 |
| 39 | 第ゼロ感 | 10-FEET | 2022 | 男聲 |
| 40 | 一途 | King Gnu | 2021 | 男聲 |
| 41 | AIZO | King Gnu | 2026 | 男聲 |
| 42 | うっせぇわ | Ado | 2020 | 女聲 |
| 43 | ただ声一つ | ロクデナシ | 2021 | 女聲 |
| 44 | Pale Blue | 米津玄師 | 2021 | 男聲 |
| 45 | チキチキバンバン | QUEENDOM | 2022 | 女聲 |
| 46 | さよーならまたいつか! | 米津玄師 | 2024 | 男聲 |
| 47 | 死神 | 米津玄師 | 2021 | 男聲 |
| 48 | 夢幻 | MY FIRST STORY & HYDE | 2024 | 男聲 |
| 49 | メリーゴーランド | 優里 | 2022 | 男聲 |
| 50 | 虹 | 菅田将暉 | 2020 | 男聲 |
| 51 | 私は最強 | Ado | 2022 | 女聲 |
| 52 | ギラギラ | Ado | 2021 | 女聲 |
| 53 | 踊 | Ado | 2021 | 女聲 |
| 54 | 再会 | LiSA & Uru | 2020 | 女聲 |
| 55 | 百花繚乱 | 幾田りら | 2025 | 女聲 |
| 56 | Subtitle | Official髭男dism | 2022 | 男聲 |
| 57 | One Last Kiss | 宇多田ヒカル | 2021 | 女聲 |
| 58 | Bunny Girl | AKASAKI | 2024 | 男聲 |
| 59 | 風のゆくえ | Ado | 2022 | 女聲 |
| 60 | 燈 | 崎山蒼志 | 2023 | 男聲 |
| 61 | 残酷な夜に輝け | LiSA | 2025 | 女聲 |
| 62 | メフィスト | 女王蜂 | 2025 | 合唱 |
| 63 | more than words | 羊文学 | 2023 | 女聲 |
| 64 | 「僕は...」 | あたらよ | 2024 | 女聲 |
| 65 | 色彩 | yama | 2022 | 女聲 |
| 66 | オトノケ | Creepy Nuts | 2024 | 男聲 |
| 67 | ミックスナッツ | Official髭男dism | 2022 | 男聲 |
| 68 | 裸の勇者 | Vaundy | 2022 | 男聲 |
| 69 | 君に夢中 | 宇多田ヒカル | 2021 | 女聲 |
| 70 | ウタカタララバイ | Ado | 2022 | 女聲 |
| 71 | lulu. | Mrs. GREEN APPLE | 2026 | 男聲 |
| 72 | Tot Musica | Ado | 2022 | 女聲 |
| 73 | Anytime Anywhere | milet | 2023 | 女聲 |
| 74 | 僕の戦争 | 神聖かまってちゃん | 2021 | 男聲 |
| 75 | カナタハルカ | RADWIMPS | 2022 | 男聲 |
| 76 | Oz. | yama | 2021 | 女聲 |
| 77 | レオ | 優里 | 2022 | 男聲 |
| 78 | 満ちてゆく | 藤井風 | 2024 | 男聲 |
| 79 | 明け星 | LiSA | 2021 | 女聲 |
| 80 | Good Love Your Love | DEEP SQUAD | 2020 | 男聲 |
| 81 | M八七 | 米津玄師 | 2022 | 男聲 |
| 82 | 螺旋 | 9Lana | 2026 | 女聲 |
| 83 | Cry Baby | Official髭男dism | 2021 | 男聲 |
| 84 | おもかげ | milet, Aimer & 幾田りら | 2021 | 女聲 |
| 85 | 不思議 | 星野源 | 2021 | 男聲 |
| 86 | 旋律と結晶 | TENBLANK | 2025 | 男聲 |
| 87 | LADY | 米津玄師 | 2023 | 男聲 |
| 88 | 往け | LiSA | 2021 | 女聲 |
| 89 | 花に亡霊（花上的亡靈） | ヨルシカ | 2020 | 女聲 |
| 90 | 太陽が昇らない世界 | Aimer | 2025 | 女聲 |
| 91 | BOW AND ARROW | 米津玄師 | 2025 | 男聲 |
| 92 | 朝が来る | Aimer | 2022 | 女聲 |
| 93 | ギターと孤独と蒼い惑星 | 結束バンド | 2022 | 女聲 |
| 94 | ファタール | GEMN, 中島健人 & キタニタツヤ | 2024 | 男聲 |
| 95 | 約束のうた | TENBLANK | 2025 | 男聲 |
| 96 | The Story of Us | milet | 2026 | 女聲 |
| 97 | TAIDADA | ずっと真夜中でいいのに。 | 2024 | 女聲 |
| 98 | シトラス | TENBLANK | 2025 | 男聲 |
| 99 | MATRIX | TENBLANK | 2025 | 男聲 |
| 100 | カメレオン | King Gnu | 2022 | 男聲 |
