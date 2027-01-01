**简体中文** · [English](README.en.md)

# ![夜鹭拼音字体 · 用字体实现汉语拼音的规范排版](assets/brand/zh/YeluPinyin.png)

夜鹭拼音是一项基于个人学习与实践开展的字体设计与开发实验。以汉语拼音相关标准和规范文件为依据，通过字体设计与 OpenType 技术，实现汉字注音、分词连写、声调标注、儿化音及拼音标点等排版功能。

在支持相应 OpenType 功能的软件中，输入或选中汉字，将字体设置为夜鹭拼音，即可在汉字上方显示拼音。

无需额外安装注音插件，无需连接网络。

> [!IMPORTANT]
> **即使自动注音正常，手动注音和分词连写在许多软件环境中仍可能不生效。**
> 各操作系统、软件及版本的兼容性仍待逐项测试。网页试排效果不能代表本地软件的表现，正式使用前请[分别测试这两项功能](#兼容性自测)。

**[在线试用](https://tasuid.github.io/YeluPinyin/) · [下载字体](#下载字体) · [功能说明](docs/Features.md) · [使用方法](#使用方法) · [许可与致谢](#许可与致谢) · [问题反馈](#问题反馈) · [赞助](#赞助)**

## 字体家族

![同样的「夜鹭」两字，分别用黑体、宋体、仿宋、楷体（开发中）和文楷排印](assets/brand/zh/YeluPinyin-Family.png)

可在线试排宋体、黑体、仿宋和文楷，对比逐字注音与分词连写的效果。

| 字体名称 | 英文名称 | 当前版本 | 状态 |
|---|---|---|---|
| 夜鹭拼音文楷 | Yelu Pinyin WenKai | v0.203 | [下载](https://github.com/TasuiD/YeluPinyin/releases/download/v0.203/YeluPinyinWenKai-v0.203.zip) |
| 夜鹭拼音黑 | Yelu Pinyin Hei | v0.202 | [下载](https://github.com/TasuiD/YeluPinyin/releases/download/v0.202/YeluPinyinHei-v0.202.zip) |
| 夜鹭拼音宋 | Yelu Pinyin Song | v0.202 | [下载](https://github.com/TasuiD/YeluPinyin/releases/download/v0.202/YeluPinyinSong-v0.202.zip) |
| 夜鹭拼音仿宋 | Yelu Pinyin FangSong | v0.202 | [下载](https://github.com/TasuiD/YeluPinyin/releases/download/v0.202/YeluPinyinFangSong-v0.202.zip) |
| 夜鹭拼音楷 | Yelu Pinyin Kai | — | 开发中 |

## 下载字体

**兼容性提醒**　手动注音和分词连写可能受软件及版本限制。安装后，请先做[兼容性自测](#兼容性自测)。

四款均为 Regular 字重的 TrueType 字体，覆盖《通用规范汉字表》全部 8,105 字。下列下载包均附中英文离线手册、九组实排样张和许可文件。

| 字体 | 正文 | 拼音 | 下载 |
|---|---|---|---|
| [夜鹭拼音宋](licenses/fonts/Song/NOTICE.md) | 思源宋体 SC | Source Serif 4 | [完整发布包](https://github.com/TasuiD/YeluPinyin/releases/download/v0.202/YeluPinyinSong-v0.202.zip) |
| [夜鹭拼音黑](licenses/fonts/Hei/NOTICE.md) | 思源黑体 SC | 思源黑体 SC | [完整发布包](https://github.com/TasuiD/YeluPinyin/releases/download/v0.202/YeluPinyinHei-v0.202.zip) |
| [夜鹭拼音仿宋](licenses/fonts/FangSong/NOTICE.md) | 朱雀仿宋 | Crimson Pro | [完整发布包](https://github.com/TasuiD/YeluPinyin/releases/download/v0.202/YeluPinyinFangSong-v0.202.zip) |
| [夜鹭拼音文楷](licenses/fonts/WenKai/NOTICE.md) | 霞鹜文楷 GB | Klee One | [完整发布包](https://github.com/TasuiD/YeluPinyin/releases/download/v0.203/YeluPinyinWenKai-v0.203.zip) |

[文楷 v0.203 发行说明](https://github.com/TasuiD/YeluPinyin/releases/tag/v0.203) · [黑体、宋体、仿宋 v0.202 发行说明](https://github.com/TasuiD/YeluPinyin/releases/tag/v0.202) · [黑体 v0.201 发行说明](https://github.com/TasuiD/YeluPinyin/releases/tag/v0.201) · [四款 v0.200 发行说明](https://github.com/TasuiD/YeluPinyin/releases/tag/v0.200)

仿宋的「戚」与拼音 q 的下伸笔画可能轻微相接。下文样张使用黑体、宋体、仿宋、楷体和文楷。楷体仍在开发中，暂未发布。

已安装文楷的用户请先退出正在使用它的软件，安装时按提示替换旧版。

解压后，打开 `README.txt` 快速入门。中文手册为 `使用手册_UserGuide.html`，英文手册为 `UserGuide.en.html`。字体在 `字体_fonts/`，许可证和第三方资源说明在 `许可证_licenses/`。

也可[在线阅读使用说明](https://tasuid.github.io/YeluPinyin/guide.html)，或[单独下载四款字体的中英文手册](https://tasuid.github.io/YeluPinyin/YeluPinyin-Guides.zip)。

分发字体时，请一并保留版权声明和许可证。

所有公开发布版本均可通过 [Releases](https://github.com/TasuiD/YeluPinyin/releases) 页面获取。

## 功能特性

![多音字自动识别、手动标注、首字母大写、儿化音和分词连写。以「小明听着音乐，快乐地唱着歌儿。」对照逐字注音与分词连写。](assets/brand/zh/YeluPinyin-Features.png)

### 自动注音

覆盖《通用规范汉字表》全部 8,105 个汉字，在汉字上方自动显示汉语拼音。

| 汉字范围 | 字数 |
|---|---:|
| 一级字表 | 3,500 |
| 二级字表 | 3,000 |
| 三级字表 | 1,605 |
| 合计 | 8,105 |

![春眠不觉晓的自动注音效果](assets/images/specimens/zh/01-automatic.png)

### 多音字识别

根据字体内置的词组规则，在不同语境中选择相应的读音。

当前版本包含 1,041 条词组规则。

| 词语 | 拼音 | 词语 | 拼音 |
|---|---|---|---|
| 银行 | yín háng | 步行 | bù xíng |
| 长城 | cháng chéng | 长大 | zhǎng dà |
| 音乐 | yīn yuè | 快乐 | kuài lè |
| 重庆 | chóng qìng | 重要 | zhòng yào |

词组规则仍在持续整理和完善，未收录的词语及特殊语境可能出现读音错误。

![长短、长大、笑着、睡着中长和着的读音对比](assets/images/specimens/zh/02-readings.png)

### 手动指定读音

通过简单的文本指令指定汉字读音，便于处理人名、地名、古汉语及其他特殊语境。

支持四声、轻声、含 ü 的音节及拼音首字母大写。

指令生效时，手动指定的读音优先于自动注音结果。如果 `.hang2` 仍显示在正文中，或读音没有改变，请先[检查手动注音是否生效](#兼容性自测)。

![行.xing2 和行.hang2 指定不同读音](assets/images/specimens/zh/03-manual.png)

### 拼音首字母大写

![北京与北.Bei3京的拼音首字母大小写对比](assets/images/specimens/zh/04-case.png)

### 儿化音

支持儿化韵的拼音排版。

在需要儿化的「儿」字后添加 `.r`，可以将儿化标记 `r` 合并至前一个拼音音节末尾，同时保留正文中的「儿」字。

![花儿与花儿.r、门儿.r清的儿化音对比](assets/images/specimens/zh/05-erhua.png)

### 拼音宽度自适应

根据相邻拼音音节的长度，自动调整部分拼音字形的宽度，改善较长音节连续出现时的排版间距。

![长江与长城的拼音宽度自适应效果](assets/images/specimens/zh/06-width.png)

### 分词连写

通过手动标记词语边界，实现以词为单位的拼音排版。

生效时，同一个词的音节连写，词与词之间保留空隙。即使手动注音正常，分词连写也可能不生效，请[单独测试](#兼容性自测)。

![北京大学的分词连写和逐字注音对比](assets/images/specimens/zh/07-words.png)

### 拼音标点

在分词连写状态下，支持以下拼音标点功能。

- 自动添加隔音符号。
- 手动添加连接号。
- 手动添加轻声标记。

![烧鹅、西安、豆腐、中小学、粤港澳在连写和非连写时的拼音标点对比](assets/images/specimens/zh/08-pinyin-punctuation.png)

### 中文标点排版

针对汉字与拼音组合排版的特点，调整中文全宽标点的字宽及位置，优化引号与正文之间的间距，并适配连续双破折号的显示。

![她说：“听——下雨了！”的引号、双破折号及全宽标点排版](assets/images/specimens/zh/09-chinese-punctuation.png)

**[查看完整功能说明及输入示例 →](docs/Features.md)**

## 使用方法

### 1. 安装字体

下载并解压完整发布包，打开 `字体_fonts` 文件夹，双击其中的 TTF 文件安装字体。

安装完成后，重新打开文字编辑或排版软件。

### 2. 选择字体

输入或选中中文文本，在字体菜单中搜索「夜鹭拼音」或「Yelu Pinyin」，选择已安装的款式。

### 3. 自动注音

尝试输入以下文字。

```text
银行行长步行上班。
重庆，长城，长大。
听音乐，画图画，一个人玩也很快乐。
```

字体会在汉字上方自动显示拼音，并根据已收录的词组规则选择相应的读音。

### 4. 使用扩展功能

#### 兼容性自测

在实际使用的软件中分别输入下列示例。选中整段文字，包括字母、数字和符号，统一应用同一款夜鹭拼音字体。

| 功能 | 输入 | 生效时应看到 |
|---|---|---|
| 手动注音 | `行.hang2` | 「行」上方显示 **háng**，正文不显示 `.hang2` |
| 分词连写 | `北京/大学/` | 拼音显示为 **běijīng dàxué**，词内连写、词间有空隙，正文不显示斜杠 |

如果指令仍然可见、读音不变或拼音仍逐字分开，请检查半角符号和字体设置。若问题仍在，当前环境可能不支持该功能。请保留未加指令的原文，暂缓批量标注。详见[常见显示问题](docs/Features.md#103-常见显示问题)。

**导出后请再核对。** 打开成品检查读音、连写和指令是否隐藏。更换软件或版本后，请重新测试。

#### 指令示例

通过在汉字后添加文本指令，可以进一步控制拼音的读音及排版方式。

| 功能 | 实际输入 | 拼音显示 |
|---|---|---|
| 自动注音 | `中国` | zhōng guó |
| 多音字识别 | `银行` | yín háng |
| 手动指定读音 | `行.hang2` | háng |
| 手动指定轻声 | `吗.ma0` | ma |
| 输入 ü | `女.nv3` | nǚ |
| 首字母大写 | `北.Bei3京` | Běi jīng |
| 儿化音 | `花儿.r` | huār |
| 分词连写 | `北京/大学/` | běijīng dàxué |
| 首字母大写与连写 | `北.Bei3京/` | Běijīng |
| 自动隔音符号 | `烧鹅/` | shāo'é |
| 轻声标记 | `豆腐.·/` | dòu·fu |
| 连接号 | `中.-小学/` | zhōng-xiǎoxué |

表格中的拼音为纯文本示意。实际使用时，拼音显示在对应汉字上方。

### 5. 输入规则速查

| 指令 | 用途 |
|---|---|
| `.` | 引导手动拼音指令 |
| `1` | 阴平 |
| `2` | 阳平 |
| `3` | 上声 |
| `4` | 去声 |
| `0` | 轻声 |
| `v` | 代替拼音字母 ü |
| `.r` | 标记儿化音 |
| `/` | 标记词语结束位置 |
| `.-` | 添加拼音连接号 |
| `.·` | 添加拼音轻声标记 |

输入指令时，请使用半角英文句点、英文字母、数字及斜杠。轻声标记 `.·` 由半角英文句点和间隔号组成。

拼音标点仅在分词连写状态下生效。

更多输入规则、组合用法及注意事项，请参阅 [功能说明](docs/Features.md)。

## 技术说明

夜鹭拼音字体通过 OpenType 字形替换（GSUB）及字形定位（GPOS）技术，实现汉字与拼音的组合排版。

拼音字形、默认读音、词组规则及相关排版功能均集成于字体文件内部。

- 支持本地离线使用。
- 无需额外安装注音插件。
- 无需预先将汉字转换为拼音。
- 自动注音不改变原有汉字内容。
- 支持通过文本指令调整读音及排版方式。

### 横排引号测试

在 HarfBuzz 和 Apple Core Text 中检查了横排引号的位置。每款字体均覆盖 8,105 个汉字和 6,570 组词语及连写输入，未发现引号与拼音相碰。

上述测试只检查横排引号的位置。不同软件可能把汉字和指令分开排版，或为字母和符号切换字体。手动注音和分词连写的兼容性仍待逐项测试。

## 已知限制

### 读音准确性

- 当前汉字注音覆盖范围为《通用规范汉字表》8,105 字。
- 多音字词组规则尚未覆盖全部词语。
- 人名、地名、古汉语及特殊语境可能出现读音错误。
- 暂未完整处理第三声变调、「一」「不」的变调及其他语流音变。
- 部分轻声及儿化音需要手动指定。

### 排版与编辑

- 分词连写需要手动标记词语边界，暂不提供全文自动分词功能。
- 当前支持 2 至 8 个汉字的词组连写排版。
- 自动换行可能拆分词语，影响拼音连写效果。
- 暂不支持全大写拼音指令。
- 半角句点、斜杠等字符可能参与排版功能的触发。
- 手动注音和分词连写可能分别失效。读音、大小写、儿化和拼音标点等依赖指令的效果也应逐项核对。

自动生成的拼音属于字体排版效果，复制原始文本时不会自动复制这些拼音。

手动输入的控制指令属于原始文本的一部分。复制文本、更换字体或在其他软件中打开时，这些指令可能重新显示。

建议保留一份未添加控制指令的原始文本。

### 使用提示

> **请在使用前核对读音及排版结果。**
>
> 受读音数据及上下文识别能力所限，自动注音结果可能存在错误。
>
> 用于教学、教材、出版及其他对读音准确性要求较高的场景时，请结合实际语境进行人工校对和必要的修改。使用者对最终内容负责。

## 开发计划

- [ ] 持续扩充及校订多音字词库
- [ ] 完善轻声、儿化音及语流音变处理
- [ ] 探索全文自动分词，按词连写拼音
- [ ] 优化汉字与拼音的排版关系
- [ ] 扩展汉字及拼音覆盖范围
- [ ] 提升不同软件环境下的兼容性
- [ ] 开发夜鹭拼音楷

具体开发内容及发布进度将根据实际情况调整。

## 许可与致谢

### 字体许可

[夜鹭拼音宋](licenses/fonts/Song/OFL.txt)、[夜鹭拼音黑](licenses/fonts/Hei/OFL.txt)、[夜鹭拼音仿宋](licenses/fonts/FangSong/OFL.txt)与[夜鹭拼音文楷](licenses/fonts/WenKai/OFL.txt)均采用 SIL Open Font License 1.1。

在遵守许可证条款的前提下，可免费用于个人及商业项目，允许嵌入、修改和再分发。

使用本字体制作的课件、书籍、图片等作品无需采用相同的许可证。

请勿单独售卖字体文件。修改及再分发字体时，请遵守完整的许可证条款及保留字体名称相关规定。

### 字形来源

**Dray Zhang** 在上游字体的基础上调整了拼音字母的轮廓、比例和位置，并开发了汉字与拼音的 OpenType 排版功能。

正文与拼音的字形来源见[下载表](#下载字体)，详细署名见[宋体](licenses/fonts/Song/NOTICE.md)、[黑体](licenses/fonts/Hei/NOTICE.md)、[仿宋](licenses/fonts/FangSong/NOTICE.md)和[文楷](licenses/fonts/WenKai/NOTICE.md)。

### 读音数据

单字默认读音来自 [Unicode Unihan Database](https://www.unicode.org/reports/tr38/)，采用 Unicode 18.0.0 的 `kMandarin` 字段首项。

Unicode 数据采用 [Unicode License v3](licenses/data/Unicode-LICENSE.txt)。

夜鹭拼音字体的多音字词组规则由作者自行编写。

### 相关文件

- [夜鹭拼音文楷来源与许可](licenses/WenKai.md)
- [SIL Open Font License 1.1](licenses/fonts/WenKai/OFL.txt)
- [Unicode License v3](licenses/data/Unicode-LICENSE.txt)

感谢落霞孤鹜（LXGW）、FONTWORKS、Klee 项目作者、Unicode 及相关开源项目的贡献者。

## 问题反馈

**使用是最好的支持，反馈是最好的帮助。**

欢迎通过以下渠道交流、反馈问题及提出改进建议。

- **GitHub Issues**：[提交问题](https://github.com/TasuiD/YeluPinyin/issues)
- **QQ 交流群**：`625634328`

欢迎反馈以下问题：

- 汉字读音错误
- 多音字识别错误
- 拼音字形问题
- 拼音间距及定位问题
- 分词连写及标点问题
- 软件兼容性问题
- 新功能建议

为便于复现和排查问题，建议提供以下信息：

1. 字体名称及版本。
2. 操作系统及版本。
3. 使用的软件及版本。
4. 实际输入的文字及完整指令。
5. 实际显示效果与预期结果。
6. 相关截图（如有）。

提交反馈前，请隐去个人信息。

## 赞助

### 请夜鹭吃条鱼 <img src="website/heron.png" width="30" height="20" alt="">

你的支持能让我花更多时间更新并维护夜鹭项目！

**赞助入口尚未开放，现在试用和反馈就是最好的支持**

<details open>
<summary>赞助须知</summary>

赞助完全自愿，不影响字体的获取、使用及商业授权。

</details>

## 关于项目

**夜鹭拼音字体 · Yelu Pinyin**

字体改造与工程开发：Dray Zhang

Copyright © 2026 Dray Zhang.
