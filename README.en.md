[简体中文](README.md) · **English**

# ![Yelu Pinyin Font](assets/brand/en/YeluPinyin.png)

Yelu Pinyin is an independent type design project that brings the conventions of Hanyu Pinyin into Chinese fonts. The fonts use OpenType to place pinyin above Chinese characters, mark tones, join syllables by word and handle erhua and punctuation.

In an app that supports the required OpenType features, type or select Chinese text and choose a Yelu Pinyin font. The readings appear above the characters automatically.

Once installed, the fonts work offline without a plug-in.

> [!IMPORTANT]
> **Manual readings and word-based pinyin may fail in many apps, even when automatic pinyin works.**
> Compatibility still needs testing across operating systems, apps and versions. The web preview may differ from your local results. [Test both features separately](#compatibility-check) before using them in a document.

**[Try the fonts](https://tasuid.github.io/YeluPinyin/en/) · [Download](#download-fonts) · [Features](#features) · [Getting started](#getting-started) · [Licenses and credits](#licenses-and-credits) · [Feedback](#feedback) · [Support](#support)**

## Font family

![夜鹭 in Heiti, Songti, FangSong, Kai (in development) and WenKai](assets/brand/en/YeluPinyin-Family.png)

Try the four released fonts online to compare pinyin by character and by word.

| Font | Chinese name | Version | Availability |
|---|---|---|---|
| Yelu Pinyin WenKai | 夜鹭拼音文楷 | v0.203 | [Download](https://github.com/TasuiD/YeluPinyin/releases/download/v0.203/YeluPinyinWenKai-v0.203.zip) |
| Yelu Pinyin Hei | 夜鹭拼音黑 | v0.202 | [Download](https://github.com/TasuiD/YeluPinyin/releases/download/v0.202/YeluPinyinHei-v0.202.zip) |
| Yelu Pinyin Song | 夜鹭拼音宋 | v0.202 | [Download](https://github.com/TasuiD/YeluPinyin/releases/download/v0.202/YeluPinyinSong-v0.202.zip) |
| Yelu Pinyin FangSong | 夜鹭拼音仿宋 | v0.202 | [Download](https://github.com/TasuiD/YeluPinyin/releases/download/v0.202/YeluPinyinFangSong-v0.202.zip) |
| Yelu Pinyin Kai | 夜鹭拼音楷 | — | In development |

## Download fonts

**Compatibility varies by app and version.** After installing the font, [test manual readings and word-based pinyin](#compatibility-check) before marking up a full document.

Each download includes a Regular TrueType font covering all 8,105 characters in the *Table of General Standard Chinese Characters* (通用规范汉字表), offline guides in English and Chinese, nine typeset specimens and the license files.

| Font | Body text | Pinyin | Download |
|---|---|---|---|
| [Yelu Pinyin Song](licenses/fonts/Song/NOTICE.md) | Source Han Serif SC | Source Serif 4 | [ZIP](https://github.com/TasuiD/YeluPinyin/releases/download/v0.202/YeluPinyinSong-v0.202.zip) |
| [Yelu Pinyin Hei](licenses/fonts/Hei/NOTICE.md) | Source Han Sans SC | Source Han Sans SC | [ZIP](https://github.com/TasuiD/YeluPinyin/releases/download/v0.202/YeluPinyinHei-v0.202.zip) |
| [Yelu Pinyin FangSong](licenses/fonts/FangSong/NOTICE.md) | Zhuque FangSong | Crimson Pro | [ZIP](https://github.com/TasuiD/YeluPinyin/releases/download/v0.202/YeluPinyinFangSong-v0.202.zip) |
| [Yelu Pinyin WenKai](licenses/fonts/WenKai/NOTICE.md) | LXGW WenKai GB | Klee One | [ZIP](https://github.com/TasuiD/YeluPinyin/releases/download/v0.203/YeluPinyinWenKai-v0.203.zip) |

[WenKai v0.203 release notes](https://github.com/TasuiD/YeluPinyin/releases/tag/v0.203) · [Heiti, Songti and FangSong v0.202 release notes](https://github.com/TasuiD/YeluPinyin/releases/tag/v0.202) · [Heiti v0.201 release notes](https://github.com/TasuiD/YeluPinyin/releases/tag/v0.201) · [Family v0.200 release notes](https://github.com/TasuiD/YeluPinyin/releases/tag/v0.200)

**Updating WenKai?** Quit apps that use the font, then replace the old version when prompted.

In FangSong, the tail of the pinyin letter *q* may touch the character 戚 below it. The specimens show Heiti, Songti, FangSong, Kai and WenKai. Kai is still in development.

Unzip the package and open `README.txt` for a quick start. The English guide is `UserGuide.en.html` and the Chinese guide is `使用手册_UserGuide.html`. The font is in `字体_fonts/`. Licenses and third-party notices are in `许可证_licenses/`.

You can also [read the guide online](https://tasuid.github.io/YeluPinyin/en/guide.html) or [download the guides for all four fonts](https://tasuid.github.io/YeluPinyin/YeluPinyin-Guides.zip).

Keep the copyright notices and licenses with the fonts when redistributing them.

All public versions are available on the [Releases page](https://github.com/TasuiD/YeluPinyin/releases).

## Features

![Contextual readings, manual annotation, initial capitals, erhua and pinyin by word. The same sentence is shown with pinyin by character and by word.](assets/brand/en/YeluPinyin-Features.png)

### Automatic pinyin

The fonts display a reading above each of the 8,105 characters in the standard list.

| Character list | Characters |
|---|---:|
| Level 1 | 3,500 |
| Level 2 | 3,000 |
| Level 3 | 1,605 |
| Total | 8,105 |

![Automatic pinyin above 春眠不觉晓](assets/images/specimens/en/01-automatic.png)

### Characters with multiple readings

The fonts use 1,041 built-in phrase rules to choose readings in context. For example, 行 is pronounced *háng* in 银行 (bank) and *xíng* in 步行 (walk).

| Word | Pinyin | Word | Pinyin |
|---|---|---|---|
| 银行 | yín háng | 步行 | bù xíng |
| 长城 | cháng chéng | 长大 | zhǎng dà |
| 音乐 | yīn yuè | 快乐 | kuài lè |
| 重庆 | chóng qìng | 重要 | zhòng yào |

The rules are still being expanded and reviewed. Check readings in unfamiliar words and unusual contexts.

![Different readings of 长 and 着 in 长短, 长大, 笑着 and 睡着](assets/images/specimens/en/02-readings.png)

### Choose a pronunciation

Type a period, the syllable and a tone number immediately after the character. When the command works, it overrides the automatic reading. This is useful for names, places and classical Chinese.

You can specify any of the four tones or the neutral tone, type syllables containing ü and capitalize the first letter. If `.hang2` stays visible or the reading does not change, [check manual readings](#compatibility-check).

![The commands 行.xing2 and 行.hang2 give the same character two different readings](assets/images/specimens/en/03-manual.png)

### Capital letters

Capitalize the first letter of the syllable in a command. For example, `北.Bei3京` puts *Běi* above 北.

![Lowercase and capitalized pinyin in 北京 and 北.Bei3京](assets/images/specimens/en/04-case.png)

### Erhua

When 儿 adds an *r* sound to the preceding syllable, type `.r` immediately after 儿. The font adds *r* to the end of that syllable and keeps 儿 in the Chinese text.

![Erhua in 花儿, 花儿.r and 门儿.r清](assets/images/specimens/en/05-erhua.png)

### Automatic syllable widths

When long syllables sit next to each other, the font can use narrower pinyin glyphs to give them more room.

![Pinyin widths in 长江 and 长城](assets/images/specimens/en/06-width.png)

### Join syllables by word

Mark the end of each word with a slash. The syllables within each word should join, with a space between words. [Test word-based pinyin separately](#compatibility-check) even if manual readings work.

![Pinyin by character and by word in 北京大学](assets/images/specimens/en/07-words.png)

### Pinyin punctuation

When you mark word boundaries, the font can add three kinds of punctuation.

- It inserts apostrophes automatically where needed.
- Type `.-` to add a hyphen.
- Type `.·` to mark a neutral tone with a middle dot.

![Punctuation with and without word boundaries in 烧鹅, 西安, 豆腐, 中小学 and 粤港澳](assets/images/specimens/en/08-pinyin-punctuation.png)

### Chinese punctuation

The fonts adjust the width and position of full-width punctuation, bring quotation marks closer to the enclosed text and align pairs of em dashes.

![Quotation marks, a double em dash and full-width punctuation in 她说：“听——下雨了！”](assets/images/specimens/en/09-chinese-punctuation.png)

**[English user guide](https://tasuid.github.io/YeluPinyin/en/guide.html) · [Full feature reference and examples in Chinese](docs/Features.md)**

## Getting started

### 1. Install a font

Unzip the download, open `字体_fonts` and double-click the TTF file. Follow the installation prompts, then quit and reopen your writing or design app.

### 2. Select the font

Type or select Chinese text. Search the font menu for “Yelu Pinyin” or “夜鹭拼音” and choose the font you installed.

### 3. Try automatic pinyin

Paste these lines into your document.

```text
银行行长步行上班。
重庆，长城，长大。
听音乐，画图画，一个人玩也很快乐。
```

Pinyin appears above the characters. The font uses its phrase rules to select the reading of each character in context.

### 4. Adjust the readings and layout

#### Compatibility check

Try each example in the app you plan to use. Apply the same Yelu Pinyin font to the entire string, including the letters, digits and punctuation.

| Feature | Input | Expected result |
|---|---|---|
| Manual reading | `行.hang2` | **háng** appears above 行. The command `.hang2` is hidden. |
| Word-based pinyin | `北京/大学/` | **běijīng dàxué** appears with a space only between the words. Both slashes are hidden. |

If a command stays visible, a reading does not change or syllables remain separate, check the punctuation and font settings. If that does not help, your app or version may lack support. Keep a clean copy of the original and test before marking up the full document.

**Check the exported file too.** Review the readings and word spacing, and make sure the commands remain hidden. Repeat both checks when you switch apps or versions.

#### Command examples

Add commands directly after the characters you want to change.

| Feature | Input | Pinyin |
|---|---|---|
| Automatic pinyin | `中国` | zhōng guó |
| Reading in context | `银行` | yín háng |
| Manual reading | `行.hang2` | háng |
| Neutral tone | `吗.ma0` | ma |
| Typing ü | `女.nv3` | nǚ |
| Initial capital | `北.Bei3京` | Běi jīng |
| Erhua | `花儿.r` | huār |
| Word spacing | `北京/大学/` | běijīng dàxué |
| Initial capital and word spacing | `北.Bei3京/` | Běijīng |
| Automatic apostrophe | `烧鹅/` | shāo'é |
| Neutral-tone dot | `豆腐.·/` | dòu·fu |
| Hyphen | `中.-小学/` | zhōng-xiǎoxué |

The table shows pinyin as plain text. In your document, the font places it above the corresponding characters.

### 5. Command reference

| Command | Purpose |
|---|---|
| `.` | Start a pinyin command |
| `1` | First tone, high level |
| `2` | Second tone, rising |
| `3` | Third tone, dipping |
| `4` | Fourth tone, falling |
| `0` | Neutral tone |
| `v` | Type ü |
| `.r` | Mark erhua |
| `/` | End a word |
| `.-` | Add a pinyin hyphen |
| `.·` | Add a neutral-tone dot |

Use the standard English period, letters, digits and forward slash. The command `.·` consists of a period followed by a middle dot (U+00B7).

Pinyin punctuation works only in words marked with a final slash.

See the [user guide](https://tasuid.github.io/YeluPinyin/en/guide.html) for more examples, combinations and layout tips.

## How it works

Yelu Pinyin uses OpenType glyph substitution (GSUB) and positioning (GPOS) to place pinyin above Chinese characters. Each font contains the pinyin glyphs, default readings, phrase rules and layout features.

- Use the fonts offline.
- No plug-in is required.
- Type Chinese directly without converting it to pinyin first.
- Automatic pinyin leaves the underlying Chinese text unchanged.
- Use text commands to change readings and layout.

### Quotation marks in horizontal text

Tests in HarfBuzz and Apple Core Text covered 8,105 characters and 6,570 examples of words and joined syllables per font. No quotation marks touched the pinyin in these tests.

These tests covered quotation marks only. Some apps may separate a command from its character or use a fallback font for letters and symbols. Compatibility with manual readings and word-based pinyin still needs testing across apps and versions.

## Known limitations

### Pronunciation

- The fonts cover the 8,105 characters in the standard list.
- The phrase rules cover only some words with multiple possible readings.
- Names, place names, classical Chinese and unusual contexts may produce incorrect readings.
- The fonts handle some changes in connected speech only partially, including third-tone sandhi and tone changes in 一 and 不.
- Some neutral tones and erhua endings need manual commands.

### Layout and editing

- Mark word boundaries manually. The fonts cannot automatically divide a passage into words.
- You can join the syllables of words containing 2 to 8 characters.
- Automatic line breaks can split a word and disrupt its pinyin.
- Commands written entirely in uppercase are unsupported.
- Periods and slashes after Chinese characters can trigger commands.
- Manual readings and word-based pinyin can fail independently. Check other commands you use, including capitalization, erhua and pinyin punctuation.

The font draws the automatic pinyin. Copying the underlying text does not copy those readings.

Manual commands remain in the text. They may reappear when you copy the text, change fonts or open a document in another app. Keep a clean copy of the original text without commands.

### Before you use the fonts

> **Check the readings and layout before teaching or publishing.**
>
> Automatic readings can be wrong because the data and phrase rules cover a limited range of contexts.
>
> For lessons, textbooks, publications and other uses where accuracy matters, review each reading in context and correct it as needed. You are responsible for the final content.

## Development plans

- [ ] Expand and review the phrase rules for characters with multiple readings.
- [ ] Improve neutral tones, erhua and pronunciation changes in connected speech.
- [ ] Explore automatic word segmentation and word-based pinyin.
- [ ] Improve the alignment of Chinese characters and pinyin.
- [ ] Extend character and syllable coverage.
- [ ] Improve compatibility across apps.
- [ ] Develop Yelu Pinyin Kai.

Priorities and release dates may change.

## Licenses and credits

### Font licenses

[Yelu Pinyin Song](licenses/fonts/Song/OFL.txt), [Yelu Pinyin Hei](licenses/fonts/Hei/OFL.txt), [Yelu Pinyin FangSong](licenses/fonts/FangSong/OFL.txt) and [Yelu Pinyin WenKai](licenses/fonts/WenKai/OFL.txt) are licensed under the SIL Open Font License 1.1.

The fonts are free for personal and commercial use. You may embed, modify and redistribute them under the terms of the license.

Teaching materials, books, images and other works you create with these fonts do not have to use the same license.

Do not sell the font files on their own. When modifying or redistributing them, follow the full license terms, including the Reserved Font Name provisions.

### Type design

**Dray Zhang** refined the outlines, proportions and placement of the pinyin letters and developed the OpenType features that position them above Chinese characters.

The [download table](#download-fonts) lists the source fonts for body text and pinyin. See the full credits for [Songti](licenses/fonts/Song/NOTICE.md), [Heiti](licenses/fonts/Hei/NOTICE.md), [FangSong](licenses/fonts/FangSong/NOTICE.md) and [WenKai](licenses/fonts/WenKai/NOTICE.md).

### Pronunciation data

Each character’s default reading comes from the first entry in the `kMandarin` field of the [Unicode Unihan Database](https://www.unicode.org/reports/tr38/), version 18.0.0.

The data is available under the [Unicode License v3](licenses/data/Unicode-LICENSE.txt).

The Yelu Pinyin project wrote the phrase rules for characters with multiple readings.

### Related files

- [Yelu Pinyin WenKai sources and licenses (Chinese)](licenses/WenKai.md)
- [SIL Open Font License 1.1](licenses/fonts/WenKai/OFL.txt)
- [Unicode License v3](licenses/data/Unicode-LICENSE.txt)

Thanks to LXGW, FONTWORKS, the Klee Project Authors, Unicode and the contributors to the open-source projects behind these fonts.

## Feedback

**Using the fonts helps the project. Your feedback helps improve them.**

- [Report a problem on GitHub Issues](https://github.com/TasuiD/YeluPinyin/issues)
- Join QQ group `625634328`.

We welcome reports about incorrect readings, characters with multiple readings, pinyin letterforms, spacing, positioning, word boundaries, punctuation and software compatibility. Feature suggestions are welcome too.

To help us reproduce a problem, please include the following details.

1. Font name and version.
2. Operating system and version.
3. App name and version.
4. Exact input, including all commands.
5. What you saw and what you expected.
6. A screenshot, if available.

Remove personal information before sharing a report.

## Support

### Buy the heron a fish <img src="website/heron.png" width="30" height="20" alt="">

Your support helps me maintain and improve Yelu Pinyin.

**We’re not accepting donations yet. For now, the best way to support the project is to try the fonts and share your feedback.**

<details open>
<summary>About donations</summary>

Donations are voluntary. You can download and use the fonts for personal and commercial projects without donating.

</details>

## About the project

**Yelu Pinyin · 夜鹭拼音字体**

Font adaptation and engineering by Dray Zhang

Copyright © 2026 Dray Zhang.
