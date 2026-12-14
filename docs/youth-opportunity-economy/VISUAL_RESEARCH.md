# Visual research notes

These notes collect the sources used for the Callback color and appearance discussion. They are reading notes, not a decision that the pilot already follows. The current app still uses a dark field. A later visual pass can change that.

Callback serves ages 13–24, plus parents, school coordinators, and businesses. A color choice has to work for all of those readers.

## Where to search

Use these places first. Prefer the original study or the publisher page over a blog summary.

| Place | Use it for |
| --- | --- |
| [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/) | Appearance, color, contrast, type, touch, and accessibility rules |
| [Nielsen Norman Group](https://www.nngroup.com/articles/) | Usability reviews that point back to the underlying studies |
| [Pew Research Center, Internet and Technology](https://www.pewresearch.org/internet/) | Which platforms U.S. teens actually use |
| [Google Scholar](https://scholar.google.com/) | Finding the paper, then opening the journal or university copy |
| [PubMed](https://pubmed.ncbi.nlm.nih.gov/) | Vision, reading, and eye-strain studies |
| [W3C Web Content Accessibility Guidelines](https://www.w3.org/TR/WCAG22/) | Contrast and text-size requirements for the web |
| Journal sites such as [Ergonomics](https://www.tandfonline.com/journals/terg20) and [Human Factors](https://journals.sagepub.com/home/hfs) | The reading-performance papers themselves |

Search phrases that find this material: `display polarity`, `positive polarity reading`, `dark mode visual acuity`, `contrast polarity`, `prefers-color-scheme`, and `teen platform use`.

Treat a survey of “I prefer dark mode” as preference. Treat a lab task that measures reading or acuity as performance. Those two results can disagree.

## What the sources say

### Reading performance

Piepenbrock, Mayr, Mund, and Buchner (2013) tested younger adults aged 18–33 and older adults aged 60–85. Dark text on a light background produced better visual acuity and better proofreading in both groups. The paper recommends that light field for every age. Younger readers are in the Callback age range. The study does not include ages 13–17.

- Piepenbrock, C., Mayr, S., Mund, I., and Buchner, A. (2013). Positive display polarity is advantageous for both younger and older adults. *Ergonomics*, 56(7), 1116–1124. [University copy](https://www.psychologie.hhu.de/fileadmin/redaktion/Oeffentliche_Medien/Fakultaeten/Mathematisch-Naturwissenschaftliche_Fakultaet/Psychologie/AAP/Publikationen/2013/Piepenbrock-2013-Positive_display_polarity_is_.pdf) · [Journal record](https://www.tandfonline.com/doi/full/10.1080/00140139.2013.790485)

Nielsen Norman Group reviewed this literature in 2020. For people with normal or corrected vision, light mode usually supports better reading, especially for small text. Dark mode can help some people with cloudy ocular media, such as cataract. The review recommends offering both modes, and following the system setting when the platform provides one. NN/g states that it did not run its own dark-mode study.

- Budiu, R. (2020, February 2). Dark Mode vs. Light Mode: Which Is Better? Nielsen Norman Group. https://www.nngroup.com/articles/dark-mode/

### Preference

Preference studies are smaller and easier to bias.

A University of Turku master’s thesis surveyed 98 people in October 2023. Of the 38 respondents aged 18–24, 89.5% were active dark-mode users. The author notes that the sample skewed toward university STEM students, so the result should not be read as the whole age group.

- The thesis PDF is hosted at the University of Turku: https://www.utupub.fi/server/api/core/bitstreams/aabce74c-669b-465d-a9d8-deda30451c8d/content

A 2026 mobile study surveyed 215 people aged 18–45. In the 18–22 group, 74.5% preferred dark mode. Preference fell with age. The same survey found 87.4% preferred dark mode from 6 PM to midnight, and 52.1% preferred it from 6 AM to 6 PM. A lab session with 45 adults aged 19–32 found dark mode more comfortable in dim light and light mode more comfortable in bright light. The authors conclude that the better mode depends on the room, and that automatic switching is the practical response.

- Tuan, N. M., et al. (2026). Dark Mode vs Light Mode: Impact on User Experience and Visual Comfort in Mobile Applications. *Journal Mobile Technologies*, 4(1). https://journal.msti-indonesia.com/index.php/jms/article/download/711/579

These preference papers mostly start at age 18. They do not settle the question for ages 13–17.

### Apple’s guidance

Apple’s Human Interface Guidelines say people often choose Dark Mode as their default, and apps should respect that system choice. A permanently dark interface is for rare cases, such as immersive media. Both appearances need enough contrast. Apple’s accessibility guidance uses WCAG contrast as the check: 4.5:1 for most text, and 3:1 for large or bold text. The Dark Mode page also says custom small text should aim for 7:1.

- Apple. Dark Mode. https://developer.apple.com/design/human-interface-guidelines/dark-mode
- Apple. Accessibility. https://developer.apple.com/design/human-interface-guidelines/accessibility
- Apple. Color. https://developer.apple.com/design/human-interface-guidelines/color
- Apple. Sufficient Contrast evaluation criteria. https://developer.apple.com/help/app-store-connect/manage-app-accessibility/sufficient-contrast-evaluation-criteria/
- W3C. Web Content Accessibility Guidelines 2.2. https://www.w3.org/TR/WCAG22/

On the web, the matching system signal is the `prefers-color-scheme` media query.

### Platforms this age group uses

Pew Research Center surveys U.S. teens aged 13–17. The 2025 survey of 1,458 teens found that 92% used YouTube, 68% used TikTok, and 63% used Instagram. About three-quarters used YouTube daily, 61% used TikTok daily, and 55% used Instagram daily. These figures describe platform use. They do not measure color preference. A dark video feed is a weak model for a work platform.

- Pew Research Center. (2025, December 9). Teens, Social Media and AI Chatbots 2025. https://www.pewresearch.org/internet/2025/12/09/teens-social-media-and-ai-chatbots-2025/
- Pew Research Center. (2024, December 12). Teens, Social Media and Technology 2024. https://www.pewresearch.org/internet/2024/12/12/teens-social-media-and-technology-2024/

## Reading for the next visual pass

The sources support a light appearance when the goal is reading and credibility, and a dark appearance when the person or the room asks for it. They do not support locking Callback to a dark field. Parents, school coordinators, and business owners share the same screens, and the reading studies favor a light field for normal vision.

A later pass can follow the device light or dark setting, keep both appearances above the contrast minimum, and use icons for service categories. The current dark pilot can stay up while that pass is designed.
