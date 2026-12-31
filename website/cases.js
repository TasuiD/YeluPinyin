// Both languages use the same editable Chinese text and commands.
const automatic=[
 localize('自动注音与多音字','Automatic pinyin'),
 localize('字体自动在汉字上方标注拼音，并根据已收录的词组确定多音字的读音。','The font places pinyin above each character. It uses familiar phrases to choose between readings. Here, 乐 is yuè in 音乐 (music) and lè in 快乐 (happy).'),
 '听音乐，画图画，\n一个人玩也很快乐。'
]
const manual=[
 localize('指定读音','Choose a pronunciation'),
 localize('在汉字后依次输入半角句点、拼音音节和声调数字，中间不加空格。若指令仍显示或读音未改变，请检查格式和软件兼容性。','Type a period (.) right after the character, then the syllable and tone number, with no spaces. If the command stays visible or the reading does not change, check the format and app support.')
]
const lessons=[
 [
  localize('多音字选音','Multiple readings'),
  localize('同一个汉字在不同词语中的读音可分别指定。','Give 龟 a different reading in each word. Try deleting .jun1 to restore the automatic reading.'),
  '乌龟 龟.jun1裂 龟.qiu1兹.ci2'
 ],
 [
  localize('四声与轻声','Four tones and the neutral tone'),
  localize('1、2、3、4 分别表示阴平、阳平、上声和去声，0 表示轻声。','Use 1, 2, 3 and 4 for the four tones, and 0 for the neutral tone.'),
  '妈.ma1 麻.ma2 马.ma3 骂.ma4 吗.ma0'
 ],
 [
  localize('含 ü 的音节','Typing ü'),
  localize('输入时，用英文字母 v 代替 ü。','Type v for ü. For example, lv4 gives you lǜ and nv3 gives you nǚ.'),
  '绿.lv4色　女.nv3孩'
 ]
]
const capital=[
 localize('首字母大写','Capital letters'),
 localize('拼音音节的首字母可大写，用于标注人名、地名等专名。','Capitalize the first letter of a name. In 北京 (Beijing), type .Bei3 after 北 to display Běi.'),
 '北.Bei3京欢迎您'
]
const erhua=[
 localize('儿化音','Erhua'),
 localize('「儿」后的 .r 标记儿化。拼音在前一音节末尾加 r，汉字「儿」保留。','Type .r after 儿 to add an r to the preceding syllable. The character 儿 stays in the text.'),
 '花儿.r'
]
const words=[
 localize('分词连写','Join syllables by word'),
 localize('半角斜杠 / 标记词尾。生效时，词内拼音连写，词间留有空隙。即使手动注音正常，也请单独测试连写。','Type a slash (/) at the end of each word. Check that syllables join within each word and the slashes disappear, even if manual readings already work.'),
 '温故/而/知新/，可以/为.wei2/师/矣/。'
]
const punctuation=[
 localize('拼音标点','Pinyin punctuation'),
 localize('拼音标点仅在分词连写时生效。隔音符号按需自动添加，.· 标记轻声，.- 表示连接号。','When you mark word boundaries, the font inserts apostrophes where needed. Type .· for a neutral-tone dot or .- for a hyphen.'),
 '烧鹅/ 豆腐.·/ 中.-小学/'
]
