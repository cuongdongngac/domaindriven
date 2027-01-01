---
title: "CONTINUOUS INTEGRATION"
description: "Tích hợp liên tục"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Bounded Context — bối cảnh giới hạn</span><span class=\"nav-en\">BOUNDED CONTEXT</span></span>"
  link: "/ch14/bounded-context"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Bản đồ Context</span><span class=\"nav-en\">CONTEXT MAP</span></span>"
  link: "/ch14/context-map"
---

<BiHeading anchor="continuous-integration" en="CONTINUOUS INTEGRATION" vi="Tích hợp liên tục" />

<Parallel>
<template #en>

Having defined a BOUNDED CONTEXT, we must keep it sound.

</template>
<template #vi>

Sau khi đã định nghĩa một BOUNDED CONTEXT, chúng ta phải giữ cho nó lành mạnh.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch14/misc-061.png" alt="illustration" />

<Parallel>
<template #en>

❊ ❊ ❊

</template>
<template #vi>

❊ ❊ ❊

</template>
</Parallel>

<Parallel>
<template #en>

When a number of people are working in the same BOUNDED CONTEXT, there is a strong tendency for the model to fragment. The bigger the team, the bigger the problem, but as few as three or four people can encounter serious problems. Yet breaking down the system into ever-smaller CONTEXTS eventually loses a valuable level of integration and coherency.

</template>
<template #vi>

Khi nhiều người đang làm việc trong cùng một BOUNDED CONTEXT, có xu hướng mạnh mẽ là model sẽ bị phân mảnh. Nhóm càng lớn, vấn đề càng lớn, nhưng chỉ cần ba hay bốn người cũng có thể gặp phải các vấn đề nghiêm trọng. Thế nhưng việc chia nhỏ hệ thống thành các CONTEXT ngày càng nhỏ hơn cuối cùng sẽ mất đi một cấp độ tích hợp và gắn kết có giá trị.

</template>
</Parallel>

<Parallel>
<template #en>

Sometimes developers do not fully understand the intent of some object or interaction modeled by someone else, and they change it in a way that makes it unusable for its original purpose. Sometimes they don't realize that the concepts they are working on are already embodied in another part of the model and they duplicate (inexactly) those concepts and behavior. Sometimes they are aware of those other expressions but are afraid to tamper with them, for fear of corrupting the existing functionality, and so they proceed to duplicate concepts and functionality.

</template>
<template #vi>

Đôi khi các lập trình viên không hiểu đầy đủ ý định của một object hoặc tương tác nào đó được mô hình hóa bởi người khác, và họ thay đổi nó theo cách làm cho nó không còn sử dụng được cho mục đích ban đầu. Đôi khi họ không nhận ra rằng các khái niệm họ đang làm việc đã được thể hiện ở một phần khác của model và họ trùng lặp (không chính xác) các khái niệm và hành vi đó. Đôi khi họ biết về những biểu đạt khác đó nhưng sợ can thiệp vào chúng, lo ngại làm hỏng chức năng hiện có, vì vậy họ tiếp tục trùng lặp khái niệm và chức năng.

</template>
</Parallel>

<Parallel>
<template #en>

It is very hard to maintain the level of communication needed to develop a unified system of any size. We need ways of increasing communication and reducing complexity. We also need safety nets that prevent overcautious behavior, such as developers duplicating functionality because they are afraid they will break existing code.

</template>
<template #vi>

Rất khó để duy trì mức độ giao tiếp cần thiết để phát triển một hệ thống thống nhất ở bất kỳ quy mô nào. Chúng ta cần các cách để tăng cường giao tiếp và giảm độ phức tạp. Chúng ta cũng cần các mạng lưới an toàn ngăn chặn hành vi quá thận trọng, chẳng hạn như lập trình viên sao chép chức năng vì họ sợ phá vỡ code hiện có.

</template>
</Parallel>

<Parallel>
<template #en>

It is in this environment that Extreme Programming (XP) really comes into its own. Many XP practices are aimed at this specific problem of maintaining a coherent design that is being constantly changed by many people. XP in its purest form is a nice fit for maintaining model integrity within a single BOUNDED CONTEXT. However, whether or not XP is being used, it is essential to have some process of CONTINUOUS INTEGRATION.

</template>
<template #vi>

Chính trong môi trường này mà Extreme Programming (XP) thực sự phát huy hết sức mạnh. Nhiều thực hành XP nhằm vào vấn đề cụ thể này là duy trì một thiết kế gắn kết liên tục được thay đổi bởi nhiều người. XP ở dạng thuần khiết nhất là sự phù hợp tốt đẹp để duy trì tính nguyên vẹn của model trong một BOUNDED CONTEXT duy nhất. Tuy nhiên, dù XP có được sử dụng hay không, điều cần thiết là phải có một số quy trình TÍCH HỢP LIÊN TỤC.

</template>
</Parallel>

<Parallel>
<template #en>

CONTINUOUS INTEGRATION means that all work within the context is being merged and made consistent frequently enough that when splinters happen they are caught and corrected quickly. CONTINUOUS INTEGRATION, like everything else in domain-driven design, operates at two levels: (1) the integration of model concepts and (2) the integration of the implementation.

</template>
<template #vi>

TÍCH HỢP LIÊN TỤC có nghĩa là tất cả công việc trong context được hợp nhất và làm nhất quán đủ thường xuyên để khi các mảnh vỡ xảy ra, chúng được phát hiện và sửa chữa nhanh chóng. TÍCH HỢP LIÊN TỤC, như mọi thứ khác trong thiết kế hướng miền, hoạt động ở hai cấp độ: (1) tích hợp các khái niệm model và (2) tích hợp việc triển khai.

</template>
</Parallel>

<Parallel>
<template #en>

Concepts are integrated by constant communication among team members. The team must cultivate a shared understanding of the ever-changing model. Many practices help, but the most fundamental is constantly hammering out the UBIQUITOUS LANGUAGE. Meanwhile, the implementation artifacts are being integrated by a systematic merge/build/test process that exposes model splinters early. Many processes for integration are used, but most of the effective ones share these characteristics:

</template>
<template #vi>

Các khái niệm được tích hợp bằng giao tiếp liên tục giữa các thành viên nhóm. Nhóm phải nuôi dưỡng sự hiểu biết chung về model không ngừng thay đổi. Nhiều thực hành giúp ích, nhưng cơ bản nhất là liên tục rèn giũa NGÔN NGỮ CHUNG. Trong khi đó, các artifact triển khai đang được tích hợp bằng một quy trình hợp nhất/xây dựng/kiểm tra có hệ thống phát hiện sớm các mảnh vỡ model. Nhiều quy trình tích hợp được sử dụng, nhưng hầu hết các quy trình hiệu quả đều có những đặc điểm này:

</template>
</Parallel>

<Parallel>
<template #en>

- A step-by-step, reproducible merge/build technique;
- Automated test suites; and
- Rules that set some reasonably small upper limit on the lifetime of unintegrated changes.

</template>
<template #vi>

- Kỹ thuật hợp nhất/xây dựng từng bước, có thể tái tạo;
- Bộ kiểm tra tự động; và
- Các quy tắc đặt ra giới hạn trên hợp lý nhỏ về thời gian tồn tại của các thay đổi chưa được tích hợp.

</template>
</Parallel>

<Parallel>
<template #en>

The other side of the coin in effective processes, although it is seldom formally included, is conceptual integration.

</template>
<template #vi>

Mặt kia của đồng tiền trong các quy trình hiệu quả, mặc dù hiếm khi được đưa vào chính thức, là tích hợp khái niệm.

</template>
</Parallel>

<Parallel>
<template #en>

- Constant exercise of the UBIQUITOUS LANGUAGE in discussions of the model and application

</template>
<template #vi>

- Thực hành liên tục NGÔN NGỮ CHUNG trong các cuộc thảo luận về model và ứng dụng

</template>
</Parallel>

<Parallel>
<template #en>

Most Agile projects have at least daily merges of each developer's code changes. The frequency can be adjusted to the pace of change, as long as any unintegrated change would be merged before a significant amount of incompatible work could be done by other team members.

</template>
<template #vi>

Hầu hết các dự án Agile có ít nhất các hợp nhất hàng ngày của các thay đổi code của mỗi lập trình viên. Tần suất có thể được điều chỉnh theo tốc độ thay đổi, miễn là bất kỳ thay đổi chưa được tích hợp nào cũng sẽ được hợp nhất trước khi một lượng đáng kể công việc không tương thích có thể được thực hiện bởi các thành viên nhóm khác.

</template>
</Parallel>

<Parallel>
<template #en>

In a MODEL-DRIVEN DESIGN, the integration of concepts smooths the way for the integration of the implementation, while the integration of the implementation proves the validity and consistency of the model and exposes splinters.

</template>
<template #vi>

Trong THIẾT KẾ HƯỚNG MODEL, việc tích hợp các khái niệm làm mượt con đường cho việc tích hợp triển khai, trong khi việc tích hợp triển khai chứng minh tính hợp lệ và nhất quán của model và phát hiện các mảnh vỡ.

</template>
</Parallel>

<Parallel>
<template #en>

Therefore:

</template>
<template #vi>

Do đó:

</template>
</Parallel>

<Parallel>
<template #en>

Institute a process of merging all code and other implementation artifacts frequently, with automated tests to flag fragmentation quickly. Relentlessly exercise the UBIQUITOUS LANGUAGE to hammer out a shared view of the model as the concepts evolve in different people's heads.

</template>
<template #vi>

Thiết lập một quy trình hợp nhất tất cả code và các artifact triển khai khác thường xuyên, với các bài kiểm tra tự động để phát hiện nhanh sự phân mảnh. Liên tục thực hành NGÔN NGỮ CHUNG để rèn giũa cái nhìn chung về model khi các khái niệm phát triển trong đầu mỗi người.

</template>
</Parallel>

<Parallel>
<template #en>

Finally, do not make the job any bigger than it has to be. CONTINUOUS INTEGRATION is essential only within a BOUNDED CONTEXT. Design issues involving neighboring CONTEXTS, including translation, don't have to be dealt with at the same pace.

</template>
<template #vi>

Cuối cùng, đừng làm cho công việc lớn hơn cần thiết. TÍCH HỢP LIÊN TỤC chỉ cần thiết trong một BOUNDED CONTEXT. Các vấn đề thiết kế liên quan đến các CONTEXT lân cận, bao gồm dịch thuật, không cần phải được giải quyết với cùng tốc độ.

</template>
</Parallel>

<Parallel>
<template #en>

❊ ❊ ❊

</template>
<template #vi>

❊ ❊ ❊

</template>
</Parallel>

<Parallel>
<template #en>

CONTINUOUS INTEGRATION would be applied within any individual BOUNDED CONTEXT that is larger than a two-person task. It maintains the integrity of that single model. When multiple BOUNDED CONTEXTS coexist, you have to decide on their relationships and design any necessary interfaces . . . .

</template>
<template #vi>

TÍCH HỢP LIÊN TỤC sẽ được áp dụng trong bất kỳ BOUNDED CONTEXT riêng lẻ nào lớn hơn một nhiệm vụ hai người. Nó duy trì tính nguyên vẹn của model đơn đó. Khi nhiều BOUNDED CONTEXT cùng tồn tại, bạn phải quyết định về các mối quan hệ của chúng và thiết kế bất kỳ interface cần thiết nào...

</template>
</Parallel>

