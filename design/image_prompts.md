# UI Design Image Generation Prompts

This file contains prompts for generating SeekForHelp UI mockups using AI image generation tools.

---

## Prompt 1: 首页 / 任务大厅

```
Mobile app UI design, task marketplace homepage, warm and friendly style with orange accent color, white background, clean card-based layout.

Main elements:
- Top search bar with rounded corners and magnifying glass icon
- Location indicator showing "朝阳区·三里屯"
- Task cards with orange "立即接单" buttons
- Task types: camera icon for photography, clipboard icon for surveys
- Soft drop shadows, 10px border radius
- Bottom navigation bar with 5 tabs (home, tasks, floating plus button, wallet, profile)

Visual style:
- Primary color: #F97316 orange
- Background: #FAFAFA light gray
- Card background: white
- Font: modern sans-serif, similar to WeChat/Alipay
- Generous white space
- Touch-friendly button heights (44px+)

Mobile phone mockup, 390px width, centered on soft gray background, professional UI design presentation, Dribbble style, UI/UX design showcase

--ar 9:19 --style raw --v 6.0
```

---

## Prompt 2: 发布任务页面

```
Mobile app UI design, task creation page, warm friendly style with orange primary color.

Main elements:
- Header with back button "发布任务"
- Location selector card showing "📍 朝阳区·三里屯"
- Task type grid: 3 options with icons (📷拍照, 📝问卷, ✅确认)
- Large text input area for task description with rounded corners
- Number input for reward points showing "50 积分"
- Time duration selector pills (30分钟, 1小时, 2小时)
- Large orange gradient button "确认发布" at bottom
- Cost summary text "预计花费：50 积分"

Visual style:
- Soft card shadows
- Orange accent color (#F97316)
- Clean input fields with 2px borders
- Pill-shaped selector buttons
- Professional mobile UI design

Mobile phone frame, iOS style, 390px width, clean modern interface, UX design mockup, UI design presentation

--ar 9:19 --style raw --v 6.0
```

---

## Prompt 3: 钱包页面

```
Mobile app UI design, digital wallet page, warm friendly style.

Main elements:
- Large centered balance display "1,250" with "积分" label below
- Two action buttons side by side: "充值" and "提现"
- Section divider line
- Transaction history list with items:
  - Green "+50 积分" for task completion rewards
  - Red "-30 积分" for task publishing expenses
- Each transaction shows description and timestamp
- All amounts right-aligned

Visual style:
- Orange primary color
- Green for positive amounts (#22C55E)
- Red for negative amounts (#EF4444)
- Clean white cards on light gray background
- Large balance typography (48px+)
- Modern financial app design similar to Alipay wallet

Mobile UI mockup, wallet screen, financial app interface, clean design, 390px width, centered presentation

--ar 9:19 --style raw --v 6.0
```

---

## Prompt 4: 任务详情页（接单后）

```
Mobile app UI design, task details page with countdown timer, warm friendly style.

Main elements:
- Blue status badge "进行中"
- Task title with icon "📷 拍摄三里屯太古里当前排队情况"
- Location card showing destination and distance (200m, 3分钟步行)
- Requirements card with checklist items
- Countdown timer showing "剩余时间：08:23"
- Large orange gradient button "提交结果"

Visual style:
- Blue accent for active state (#3B82F6)
- Orange primary color
- Card-based layout
- Clean typography hierarchy
- Urgent but friendly feeling

Mobile task detail screen, gig economy app UI, task management interface, 390px width, professional design

--ar 9:19 --style raw --v 6.0
```

---

## Prompt 5: 提交结果页面

```
Mobile app UI design, task submission page with photo upload, warm friendly style.

Main elements:
- Photo upload grid showing 1 placeholder "+" icon and 2 empty cells
- Helper text "最多5张，含时间水印"
- Large text input area for field description
- Info tip box with lightbulb icon "温馨提示：请确保照片包含时间水印..."
- Large orange gradient button "确认提交"

Visual style:
- Dashed border cells for photo upload
- Light background for upload areas
- Orange primary button
- Soft blue/gray for tip boxes
- Clean, trustworthy design

Mobile submission screen, form design, photo upload interface, gig economy app, 390px width

--ar 9:19 --style raw --v 6.0
```

---

## Prompt 6: 整体设计系统展示

```
Mobile app UI design system showcase, SeekForHelp task marketplace, warm friendly style with orange primary color.

Showcase includes:
- 6 screens arranged in grid: Home, Task List, Publish, Task Detail, Submit, Wallet
- Consistent orange (#F97316) accent color throughout
- White cards on light gray (#FAFAFA) background
- 10-16px border radius
- Soft drop shadows
- Bottom navigation bar
- Clean typography hierarchy

Visual style:
- WeChat/Alipay inspired simplicity
- Warm, approachable, community-focused
- Modern Chinese app aesthetic
- Touch-friendly proportions

UI design system presentation, mobile app screens, component library showcase, consistent visual language, professional UX design, Dribbble style

--ar 16:9 --style raw --v 6.0
```

---

## 使用说明

这些 prompt 可以用于：
1. **Midjourney** - 复制整个 prompt 到 Discord
2. **DALL-E 3** - 去掉 `--ar` 和 `--v` 参数
3. **Stable Diffusion** - 调整负面提示词

**生成建议**：
- 先生成单个页面，确认风格后再批量生成
- 可能在文字渲染上需要后期 PS 修正
- 这些 prompt 适合作为设计参考，不是最终代码
