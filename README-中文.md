# Ella’s Crossword Lab V1.3

## 升级现有 GitHub 网站（推荐）

1. 下载 V1.3 更新包并解压；更新前在旧版 Learning report 中导出 CSV 作为额外参考（旧版 CSV 并不是完整备份）。不要清除浏览器数据，不要删除已安装应用。
2. 在原仓库 https://github.com/eldonmou/grade9-crossword 的 Code 页面，Add file → Upload files，把以下六个程序文件拖进去覆盖旧文件：`index.html`、`app.js`、`progress.js`、`style.css`、`manifest.webmanifest`、`sw.js`。提交 Commit changes。
3. 保持原有 `words.js`（1500词条）、`puzzle.js`、`sync.js`、`sync-config.js` 和数据库配置不变。尤其不能覆盖已经设置好的 `sync-config.js`。
4. 等 Actions 中 Pages 部署显示成功，再联网关闭并重新打开应用。若仍显示旧版，可在 Safari/Chrome 浏览器重新打开原网址，关闭其他游戏窗口后重开。不要清除网站数据。
5. 网站仍是 https://eldonmou.github.io/grade9-crossword/ 。顶部显示 V1.3。已安装的桌面图标名称可能不会自动更新，但不影响游戏。不要为了改图标名称而删除有本地记录的应用。

首次部署使用完整版：上传压缩包内所有文件（不是压缩包本身），GitHub Pages 选择 Deploy from a branch → main → / (root) → Save。无需 Node.js。单文件试玩版可在电脑浏览器打开，file:// 本地存储支持取决于浏览器，不能代替正式站点存储；不会连接你的 Supabase 项目。

## V1.3 新功能

- 首页：Continue puzzle / New puzzle / Review words，显示累计完成关卡、练习过的词条、连续学习天数和掌握词汇量。
- 输入字母、答题、切换线索后自动保存当前棋盘和记录。答对后自动选中下一未完成单词；整关完成后自动保存成绩并显示 Next puzzle。已完成棋盘也有 Next puzzle 按钮。
- 关卡历史：编号按记录时间排序（跨设备同步后可能变化），记录日期、学科、难度、词数、独立答对比例、估算活跃时间；家长云端报告也显示关卡记录。连续学习天数按设备当地日期及有完成答题的日期计算；词汇掌握仍指连续3次独立答对。时间只估计相邻有效操作之间的时间（小于60秒），并非精确计时。
- Backup & restore：导出 JSON，包含本地单词记录、关卡记录、当前棋盘及绑定的学生 ID（不含密码或登录令牌）。请私下保存，不要上传公开 GitHub。恢复时合并已有记录、按 ID 去重，并可选择是否恢复当前棋盘；如提示存储失败，应保留备份。不同学生账号不能混用。备份也可用于手动转移当前棋盘。
- 同网址、同设备、同浏览器/网页应用存储中的 V1.2 学习记录及有效未完成棋盘自动迁移。旧版没有完整的关卡完成记录，不能补造历史，因此完成关卡统计从 V1.3 开始；升级前已完成的当前棋盘可以查看，但不补计关卡。升级前已答对的部分单词在当前关卡的成绩统计中标明缺少关卡级数据。
- 已配置的 Supabase 无需重建：原事件表可以容纳新的关卡事件。所有参与云同步的设备建议升级至 V1.3；云同步仍需实际配置验证。未完成棋盘继续本地保存，不自动云同步。家长使用独立只读账号。
- 保留原来的1500词条、Medium/Hard、英文释义/例句、中文提示、发音、间隔复习和学习报告。

## 测试与限制

通过 Chromium 模拟手机界面测试（因测试环境限制，网页内容内联加载并使用模拟 localStorage）：答对自动跳转、关卡结算、下一关、恢复存档、备份导出内容与导入去重、旧存档兼容和学习报告。未进行真实设备安装、Service Worker 离线缓存、真实本地持久化、实际文件下载及 Supabase 联机测试。建议发布后用手机完成一关、关闭重开、导出备份，再测试断网及家长端同步。

以下为原版保留功能及云端设置参考（版本名称以 V1.3 为准）：

## 2. 使用新增功能

- Example：答题前显示挖空例句，答对后显示完整句子。答题前查看例句会标记为辅助。
- Listen：调用设备英语语音，优先加拿大英语，再选美国英语及其他可用英语语音；发音前未答对会标记为辅助。语音是否离线可用取决于设备语音包，非录音素材。没有可用语音时不影响游戏。
- Learning report：7天、30天、全部记录；显示练习词数、完成次数、独立成功比例、估算学习分钟数、每日活动、各学科覆盖、已掌握词和待复习词。Export CSV 可导出给家长。掌握定义为连续3次独立答对，不代表考试成绩。历史旧版词库辅助模式的学习记录仍归为辅助练习。估算时间来自完成答题前相邻的活跃交互（间隔少于60秒），不计算空闲、未完成的练习或后台时间，不是精确计时器。
- V1.0 同一网址、同一浏览器存储中的历史和当前棋盘会迁移；以前没有日期和时间的记录只计入总覆盖及掌握情况。首次云端迁移建议只上传一份旧历史，避免原先手动复制的旧历史重复统计。不同设备安装的离线记录会各自保留。

## 3. 可选跨设备同步（必须先配置，默认关闭）

架构：GitHub Pages 提供网页；Supabase 提供身份验证和数据库。孩子在 iPad/iPhone/Android 上登录相同的 Student 账号；家长以独立 Parent 账号读取同一个孩子的学习记录。同步已完成单词的答题记录、独立/辅助、日期、估算时间、复习历史，以及 V1.3 的已完成关卡记录；不自动同步当前棋盘或未完成输入。家长端只读，不需要共享孩子密码。

### A. 创建数据库

1. 打开 https://supabase.com/ ，注册家长自己的账号，新建 Free project（建议选择靠近加拿大的可用区域）。数据库密码保存在你自己安全的位置，不放 GitHub。
2. 左侧 SQL Editor → New query，把本压缩包 `setup-supabase.sql` 全部复制到编辑器，点击 Run。应成功创建 `wordtrail_events` 和 `wordtrail_family`，并启用行级权限（RLS）。不要关闭 RLS。
3. Authentication → Users → Add user / Create user，创建孩子和家长两个独立的邮箱密码账号，确认用户已验证（管理员创建时可选择 Auto Confirm User）。邮箱可以使用家长管理的独立地址；不需要填写孩子姓名、学校等信息。不要把真实密码、邮箱列表放在公开仓库中。关闭不需要的公开注册（Authentication 的 sign-up 设置）。
4. 在 Users 页面分别复制 Parent 和 Student 的 User UID（UUID）。在 SQL Editor 执行下面一条，替换示例中的 UUID 字符串（两个 ID 不同，顺序不要反）：

```sql
insert into public.wordtrail_family(parent_id,student_id)
values ('这里填家长的UUID','这里填孩子的UUID');
```

每个家长账号目前关联一个孩子；可给同一个孩子创建多个家长账号。RLS 只允许孩子读写自己的答题记录，家长读关联孩子记录，不允许家长插入任何记录，不向匿名访客开放。应用不提供注册、删改历史或密码重置页面；账号管理由项目管理员负责。

### B. 配置网页

5. 在 Supabase 项目的 Connect 或 Settings → API Keys 中找到 Project URL（形如 https://xxxx.supabase.co）和 Publishable key（sb_publishable_...；旧项目的 anon public key 也可）。只使用公开浏览器 key，严禁使用 service_role、sb_secret_、数据库密码。
6. 修改 `sync-config.js` 两个字符串（使用普通引号）：

```js
globalThis.WORDTRAIL_SYNC = {
  url: 'https://你的项目编号.supabase.co',
  key: 'sb_publishable_你的公开key'
};
```

7. 将修改后的 sync-config.js 上传 GitHub 覆盖旧文件。重新打开游戏，点击 Sync，输入账号、密码，选择 Student 或 Parent，点击 Sign in。首次登录学生账号时，如有旧本地学习记录会询问是否上传；拒绝不会上传。
8. 家长登录后点击 Learning report 查看，Refresh cloud 可立即刷新。孩子做完单词后会尝试上传；前台每分钟、联网恢复、重新打开时会尝试同步，也可以手动 Sync now。没有网络时继续本地玩；失败不删除本地记录。两台设备分别答题通过唯一记录ID合并，不会覆盖。设备仅绑定一个学生账号；如需另一个孩子，使用不同浏览器配置文件或备份后清除站点数据。退出登录保留本地学生记录；家长报告云端缓存仅在内存中，退出会清除。

## 4. 验收及隐私

正式使用前测试：孩子设备A答题一次 → Sync now → 设备B同一学生登录查看报告 → 设备B断网答题、恢复联网同步 → 家长账号 Refresh cloud，检查两条都出现。另用未关联账号验证无法读取孩子记录。用家长账户尝试插入孩子记录应被数据库拒绝。再检查 iPad/Android 真机语音、PWA离线、CSV保存。未实际连接你的 Supabase 项目，本包不保证云端配置已成功。模拟测试验证的是客户端请求与合并，不是实际数据库权限。

仅在主动登录并同意上传旧记录后，将学习记录送往你管理的 Supabase 项目；未配置时所有记录本地保存。没有内置广告、分析追踪或AI调用。登录会话保存在当前浏览器，公用设备建议退出登录；不要清除唯一一份未同步记录。语音使用系统语音，部分语音可能联网。公开仓库的代码和 public key 可见；RLS 才是真正的访问控制。Free 项目可能因约一周不活跃暂停，需要在控制台恢复。定期导出报告留档（CSV 是报告，不是完整可恢复备份）。如需删除云端数据，用 Supabase 管理后台处理对应用户/记录；删除前先确认备份。

官方参考： https://supabase.com/docs/guides/database/postgres/row-level-security ; https://supabase.com/docs/guides/getting-started/api-keys ; https://supabase.com/pricing

## V1.2 词库与玩法
- General Science 200、Biology 250、Chemistry 250、Physics 200、Earth & Environment 200、Social Studies 400。
- 参考 BC Science 9 与 Social Studies 9 的课程主题，扩展到八至十年级相关术语；并非官方规定词表。
- Medium 无备选词，Hard 优先较长或较难术语；两者均保留主动查看中文、例句、发音、字母及答案帮助。短语在棋盘中不填空格及标点，学习报告保留原拼写。
- 新题优先尚未练习的词汇及到期复习词。历史 Easy 棋盘恢复后转 Medium，未完成的词按辅助练习计。
- BC课程：https://curriculum.gov.bc.ca/curriculum/science/9/core ；https://curriculum.gov.bc.ca/curriculum/social-studies/9/core
