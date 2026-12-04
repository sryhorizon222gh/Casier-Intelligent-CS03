# FOUR SPACES · 校园智能临时存放柜

**CS03 项目管理课程 · 第 14 组 Intocable persone**  
进度更新于 2026 年 12 月 4 日 · [Résumé en français](#résumé-en-français)

FOUR SPACES 面向大学教学楼的短时寄存场景。项目以查看空闲柜格、存放和取回书包等随身物品为例，通过网页展示使用流程和管理方式，通过桌面原型演示柜格占用状态。

## 期末演示范围

| 展示内容 | 当前范围 |
| --- | --- |
| 宣传网站 | 介绍 S01、M01、L01 三个普通柜格与 C01 温控柜格的四格构想，提供 C01 的浏览器温控模拟。 |
| 学生端界面 | 用界面示意讲解扫码进入、选择柜格和时长、存放申请与凭 PIN 取物。当前页面用于展示流程，申请无法实际提交。 |
| 管理端 Dashboard V1.2 | 法语交互原型，使用固定的模拟数据展示四格状态、占用率、使用记录和趋势。数据独立于学生端界面与桌面原型。 |
| 两格桌面原型 | 3D 打印柜体共用一块 Arduino Uno R3。S01 为普通格，C01 为冷藏模拟格。每格手动开关柜门，独立按键确认，绿灯表示空闲，红灯表示占用。C01 实物仅演示占用切换。 |

网页与桌面原型分别演示。实物环节手动存放或取出物品，关门后按下对应柜格的按钮，观察该格的红绿灯切换。早期宣传页中的 ESP32、传感器和后端数据链路属于完整系统构想。实体柜格编号以答辩 PPT 为准，部分说明书与问卷分析中的 M01 为早期桌面编号。

## 当前进度与验证

- 已整理中法文答辩 PPT、产品说明书、问卷与分析，以及宣传海报和静态宣传站。
- 宣传站的温控模拟已有自动化测试，可在仓库根目录用 Node.js 执行 `node --test promotion-html/tests/thermostat.test.cjs`。
- 实物验收仍待补录。答辩 PPT 已列出单格存取、短按与长按、两格独立切换的检查步骤，实测栏待填写。
- 法语 Dashboard V1.2 的独立 HTML 和设计说明位于项目工作目录的 `dashboard-prototype/`，在当前仓库目录之外。

## 仓库导览

下载仓库后，在浏览器打开 [宣传站首页](promotion-html/dist/index.html) 即可本地预览。

| 材料 | 中文 | Français |
| --- | --- | --- |
| 答辩 PPT | [展示文稿](zh-cn/FOUR-SPACES-介绍PPT.pptx) | [Soutenance](fr/FOUR-SPACES-Soutenance-FR.pptx) |
| 产品说明书 | [产品说明书](zh-cn/FOUR-SPACES-产品说明书-zh-CN.docx) | [Notice du prototype](fr/FOUR-SPACES-Notice-du-prototype-FR.docx) |
| 调查问卷 | [问卷 PDF](zh-cn/Questionnaire-ZH.pdf) | [Questionnaire PDF](fr/Questionnaire-FR.pdf) |
| 问卷分析 | [调查与数据分析](zh-cn/《教学楼智能临时存放柜》问卷调查与数据分析.docx) | [Analyse du questionnaire](fr/Questionnaire-Analyse-FR.docx) |
| 宣传材料 | [宣传海报](zh-cn/智能存放柜海报.png) | [Dépliant](fr/flyer.png) |

## Résumé en français

**FOUR SPACES** est un projet du cours CS03 de gestion de projet réalisé par le groupe 14, Intocable persone. Il explore le dépôt de courte durée d’effets personnels dans un bâtiment universitaire.

- Le [site de présentation](promotion-html/dist/index.html) présente un concept à quatre casiers et une simulation de la régulation thermique de C01 dans le navigateur.
- Les maquettes étudiantes illustrent le dépôt et le retrait par code PIN. Le tableau de bord d’administration V1.2 affiche des données simulées.
- Le prototype de table, présenté séparément du web, comporte deux casiers imprimés en 3D pilotés par une Arduino Uno R3. S01 est le casier standard. C01 représente le casier réfrigéré et la démonstration physique porte uniquement sur son état d’occupation. Chaque casier dispose d’un bouton et de voyants vert et rouge.
- Les essais de dépôt et de retrait, d’appui court et long et de fonctionnement indépendant des deux casiers restent à consigner. Les documents en français sont accessibles dans le tableau ci-dessus.
