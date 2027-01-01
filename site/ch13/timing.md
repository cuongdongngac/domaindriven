---
title: "Timing"
description: "Thời điểm"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Một thiết kế dành cho chính người phát triển</span><span class=\"nav-en\">A Design for Developers</span></span>"
  link: "/ch13/a-design-for-developers"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Khủng hoảng cũng là cơ hội</span><span class=\"nav-en\">Crisis as Opportunity</span></span>"
  link: "/ch13/crisis-as-opportunity"
---

<BiHeading anchor="timing" en="Timing" vi="Thời điểm" />

<Parallel>
<template #en>

If you wait until you can make a complete justification for a change, you've waited too long. Your project is already incurring heavy costs, and the postponed changes will be harder to make because the target code will have been more elaborated and more embedded in other code.

</template>
<template #vi>

Nếu bạn chờ đợi cho đến khi có thể đưa ra lý do đầy đủ cho một thay đổi, bạn đã chờ quá lâu. Dự án của bạn đã phải chịu chi phí nặng nề, và những thay đổi bị hoãn lại sẽ khó thực hiện hơn vì code mục tiêu sẽ được xây dựng thêm và nhúng sâu hơn vào code khác.

</template>
</Parallel>

<Parallel>
<template #en>

Continuous refactoring has come to be considered a "best practice," but most project teams are still too cautious about it. They see the risk of changing code and the cost of developer time to make a change; but what's harder to see is the risk of keeping an awkward design and the cost of working around that design. Developers who want to refactor are often asked to justify the decision. Although this seems reasonable, it makes an already difficult thing impossibly difficult, and tends to squelch refactoring (or drive it underground). Software development is not such a predictable process that the benefits of a change or the costs of not making a change can be accurately calculated.

</template>
<template #vi>

Tái cấu trúc liên tục đã được coi là một "thực tiễn tốt nhất," nhưng hầu hết các nhóm dự án vẫn còn quá thận trọng về điều đó. Họ thấy rủi ro khi thay đổi code và chi phí thời gian của nhà phát triển để thực hiện thay đổi; nhưng điều khó thấy hơn là rủi ro của việc giữ một thiết kế lúng túng và chi phí làm việc xung quanh thiết kế đó. Các nhà phát triển muốn tái cấu trúc thường được yêu cầu biện minh cho quyết định. Mặc dù điều này có vẻ hợp lý, nó khiến điều đã khó trở nên không thể thực hiện, và có xu hướng ngăn chặn tái cấu trúc (hoặc đẩy nó vào bóng tối). Phát triển phần mềm không phải là một quy trình có thể dự đoán đến mức lợi ích của một thay đổi hoặc chi phí của việc không thay đổi có thể được tính toán chính xác.

</template>
</Parallel>

<Parallel>
<template #en>

Refactoring toward deeper insight needs to become part of the ongoing exploration of the subject matter of the domain, the education of the developers, and the meeting of the minds of developers and domain experts. Therefore, refactor when

</template>
<template #vi>

Tái cấu trúc hướng tới hiểu biết sâu hơn cần trở thành một phần của quá trình khám phá liên tục chủ đề của domain, việc đào tạo các nhà phát triển, và sự gặp gỡ trí tuệ của các nhà phát triển và chuyên gia domain. Vì vậy, hãy tái cấu trúc khi

</template>
</Parallel>

<Parallel>
<template #en>

- The design does not express the team's current understanding of the domain;
- Important concepts are implicit in the design (and you see a way to make them explicit); or
- You see an opportunity to make some important part of the design suppler.

</template>
<template #vi>

- Thiết kế không biểu đạt sự hiểu biết hiện tại của đội về domain;
- Các khái niệm quan trọng là ngầm trong thiết kế (và bạn thấy cách để làm chúng tường minh); hoặc
- Bạn thấy cơ hội để làm một phần quan trọng của thiết kế trở nên mềm dẻo hơn.

</template>
</Parallel>

<Parallel>
<template #en>

This aggressive attitude does not justify any change at any time. Don't refactor the day before a release. Don't introduce "supple designs" that are just demonstrations of technical virtuosity but fail to cut to the core of the domain. Don't introduce a "deeper model" that you couldn't convince a domain expert to use, no matter how elegant it seems. Don't be absolute about things, but push beyond the comfort zone in the direction of favoring refactoring.

</template>
<template #vi>

Thái độ tích cực này không biện minh cho bất kỳ thay đổi nào bất cứ lúc nào. Đừng tái cấu trúc vào ngày trước khi phát hành. Đừng giới thiệu "thiết kế mềm dẻo" chỉ là minh chứng cho sự khéo léo kỹ thuật nhưng không đi vào cốt lõi của domain. Đừng giới thiệu một "model sâu hơn" mà bạn không thể thuyết phục một chuyên gia domain sử dụng, dù nó có vẻ thanh lịch đến đâu. Đừng tuyệt đối về mọi thứ, nhưng hãy vượt ra ngoài vùng an toàn theo hướng ủng hộ tái cấu trúc.

</template>
</Parallel>

