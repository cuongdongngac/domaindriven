---
title: "OPEN HOST SERVICE"
description: "Open Host Service"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Separate Ways — chia ngã</span><span class=\"nav-en\">SEPARATE WAYS</span></span>"
  link: "/ch14/separate-ways"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Published Language</span><span class=\"nav-en\">PUBLISHED LANGUAGE</span></span>"
  link: "/ch14/published-language"
---

<BiHeading anchor="open-host-service" en="OPEN HOST SERVICE" vi="Open Host Service" />

<Parallel>
<template #en>

Typically for each BOUNDED CONTEXT, you will define a translation layer for each component outside the CONTEXT with which you have to integrate. Where integration is one-off, this approach of inserting a translation layer for each external system avoids corruption of the models with a minimum of cost. But when you find your subsystem in high demand, you may need a more flexible approach.

</template>
<template #vi>

Thông thường, với mỗi BOUNDED CONTEXT, bạn sẽ định nghĩa một lớp dịch thuật cho mỗi component bên ngoài CONTEXT mà bạn phải tích hợp. Khi tích hợp là một lần, cách tiếp cận này chèn một lớp dịch thuật cho mỗi hệ thống bên ngoài tránh làm ô nhiễm các model với chi phí tối thiểu. Nhưng khi bạn thấy hệ thống con của mình được yêu cầu cao, bạn có thể cần một cách tiếp cận linh hoạt hơn.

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

When a subsystem has to be integrated with many others, customizing a translator for each can bog down the team. There is more and more to maintain, and more and more to worry about when changes are made.

</template>
<template #vi>

Khi một hệ thống con phải được tích hợp với nhiều hệ thống khác, việc tùy chỉnh một bộ dịch cho từng hệ thống có thể làm nhóm sa lầy. Ngày càng nhiều thứ cần bảo trì, và ngày càng nhiều thứ cần lo lắng khi thay đổi được thực hiện.

</template>
</Parallel>

<Parallel>
<template #en>

The team may be doing the same thing again and again. If there is any coherence to the subsystem, it is probably possible to describe it as a set of SERVICES that cover the common needs of other subsystems.

</template>
<template #vi>

Nhóm có thể đang làm đi làm lại cùng một điều. Nếu có sự gắn kết nào đó trong hệ thống con, có thể mô tả nó như một tập hợp SERVICE bao gồm các nhu cầu chung của các hệ thống con khác.

</template>
</Parallel>

<Parallel>
<template #en>

It is a lot harder to design a protocol clean enough to be understood and used by multiple teams, so it pays off only when the subsystem's resources can be described as a cohesive set of SERVICES and when there are a significant number of integrations. Under those circumstances, it can make the difference between maintenance mode and continuing development.

</template>
<template #vi>

Thiết kế một giao thức đủ rõ ràng để được hiểu và sử dụng bởi nhiều nhóm sẽ khó hơn nhiều, vì vậy nó chỉ đáng khi các tài nguyên của hệ thống con có thể được mô tả như một tập SERVICE gắn kết và khi có một số lượng đáng kể các tích hợp. Trong những hoàn cảnh đó, nó có thể tạo ra sự khác biệt giữa chế độ bảo trì và việc tiếp tục phát triển.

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

Define a protocol that gives access to your subsystem as a set of SERVICES. Open the protocol so that all who need to integrate with you can use it. Enhance and expand the protocol to handle new integration requirements, except when a single team has idiosyncratic needs. Then, use a one-off translator to augment the protocol for that special case so that the shared protocol can stay simple and coherent.

</template>
<template #vi>

Định nghĩa một giao thức cung cấp quyền truy cập vào hệ thống con của bạn như một tập hợp SERVICE. Mở giao thức để tất cả những ai cần tích hợp với bạn có thể sử dụng nó. Cải tiến và mở rộng giao thức để xử lý các yêu cầu tích hợp mới, ngoại trừ khi một nhóm có nhu cầu đặc thù. Sau đó, sử dụng một bộ dịch một lần để bổ sung giao thức cho trường hợp đặc biệt đó để giao thức chia sẻ có thể vẫn đơn giản và gắn kết.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch14/misc-073.png" alt="illustration" />

<Parallel>
<template #en>

This formalization of communication implies some shared model vocabulary-the basis of the SERVICE interfaces. As a result, the other subsystems become coupled to the model of the OPEN HOST, and other teams are forced to learn the particular dialect used by the HOST team. In some situations, using a well-known PUBLISHED LANGUAGE as the interchange model can reduce coupling and ease understanding . . . .

</template>
<template #vi>

Sự chính thức hóa giao tiếp này ẩn chứa một số từ vựng model chung — cơ sở của các interface SERVICE. Kết quả là, các hệ thống con khác bị ghép với model của OPEN HOST, và các nhóm khác bị buộc phải học phương ngữ cụ thể do nhóm HOST sử dụng. Trong một số tình huống, sử dụng một PUBLISHED LANGUAGE nổi tiếng như mô hình trao đổi có thể giảm sự ghép nối và dễ hiểu hơn...

</template>
</Parallel>

