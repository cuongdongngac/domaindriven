---
title: "Exploration Teams"
description: "Các đội thăm dò"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Khởi động</span><span class=\"nav-en\">Initiation</span></span>"
  link: "/ch13/initiation"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Tài liệu tiền nhiệm</span><span class=\"nav-en\">Prior Art</span></span>"
  link: "/ch13/prior-art"
---

<BiHeading anchor="exploration-teams" en="Exploration Teams" vi="Các đội thăm dò" />

<Parallel>
<template #en>

Whatever the source of dissatisfaction, the next step is to seek a refinement that will make the model communicate clearly and naturally. This might require only some modest change that is immediately evident and can be accomplished in a few hours. In that case, the change resembles traditional refactoring. But the search for a new model may well call for more time and the involvement of more people.

</template>
<template #vi>

Dù nguồn gốc của sự không hài lòng là gì, bước tiếp theo là tìm kiếm một sự tinh chỉnh sẽ làm cho model giao tiếp rõ ràng và tự nhiên hơn. Điều này có thể chỉ đòi hỏi một thay đổi khiêm tốn ngay lập tức rõ ràng và có thể hoàn thành trong vài giờ. Trong trường hợp đó, sự thay đổi giống như tái cấu trúc truyền thống. Nhưng việc tìm kiếm một model mới có thể đòi hỏi nhiều thời gian hơn và sự tham gia của nhiều người hơn.

</template>
</Parallel>

<Parallel>
<template #en>

The initiators of the change pick a couple of other developers who are good at thinking through that kind of problem, who know that area of the domain, or who have strong modeling skills. If there are subtleties, they make sure a domain expert is involved. This group of four or five people goes to a conference room or a coffee shop and brainstorms for half an hour to an hour and a half. They sketch UML diagrams; they try walking through scenarios using the objects. They make sure the subject matter expert understands the model and finds it useful. When they find something they are happy with, they go back and code it. Or they decide to mull it over for a few days, and they go back and work on something else. A couple of days later, the group reconvenes and goes through the exercise again. This time they are more confident, having slept on their earlier thoughts, and they reach some conclusions. They go back to their computers and code the new design.

</template>
<template #vi>

Những người khởi xướng sự thay đổi chọn thêm một vài nhà phát triển giỏi suy nghĩ qua loại vấn đề đó, những người biết vùng domain đó, hoặc những người có kỹ năng mô hình hóa mạnh. Nếu có những vấn đề tinh tế, họ đảm bảo rằng một chuyên gia domain được tham gia. Nhóm bốn hoặc năm người này đến phòng họp hoặc quán cà phê và brainstorm trong nửa giờ đến một giờ rưỡi. Họ phác thảo sơ đồ UML; họ thử đi qua các kịch bản sử dụng các đối tượng. Họ đảm bảo rằng chuyên gia về chủ đề hiểu model và thấy nó hữu ích. Khi họ tìm thấy điều gì đó họ hài lòng, họ quay lại và code nó. Hoặc họ quyết định suy nghĩ thêm vài ngày, và họ quay lại làm việc khác. Vài ngày sau, nhóm tập hợp lại và làm bài tập lần nữa. Lần này họ tự tin hơn, đã ngủ qua những suy nghĩ trước đó, và họ đạt được một số kết luận. Họ quay lại máy tính và code thiết kế mới.

</template>
</Parallel>

<Parallel>
<template #en>

There are a few keys to keeping this process productive.

</template>
<template #vi>

Có một vài chìa khóa để giữ cho quá trình này có năng suất.

</template>
</Parallel>

<Parallel>
<template #en>

- Self-determination. A small team can be assembled on the fly to explore a design problem. The team can operate for a few days and then disband. There is no need for long-term, elaborate organizational structures.
- Scope and sleep. Two or three short meetings spaced out over a few days should produce a design worth trying. Dragging it out doesn't help. If you get stuck, you may be taking on too much at once. Pick a smaller aspect of the design and focus on that.
- Exercising the UBIQUITOUS LANGUAGE. Involving the other team members-particularly the subject matter expert-in the brainstorming session creates an opportunity to exercise and refine the UBIQUITOUS LANGUAGE. The end result of the effort is a refinement of that LANGUAGE which the original developer(s) will take back and formalize in code.

</template>
<template #vi>

- Tự quyết. Một nhóm nhỏ có thể được tập hợp nhanh chóng để khám phá một vấn đề thiết kế. Nhóm có thể hoạt động trong vài ngày rồi giải tán. Không cần các cấu trúc tổ chức dài hạn, phức tạp.
- Phạm vi và giấc ngủ. Hai hoặc ba cuộc họp ngắn trong vài ngày nên tạo ra một thiết kế đáng thử. Kéo dài không giúp ích gì. Nếu bạn bị kẹt, có thể bạn đang đảm nhận quá nhiều cùng một lúc. Chọn một khía cạnh nhỏ hơn của thiết kế và tập trung vào đó.
- Luyện tập ngôn ngữ phổ quát (UBIQUITOUS LANGUAGE). Việc tham gia các thành viên khác trong nhóm — đặc biệt là chuyên gia chủ đề — trong phiên brainstorm tạo ra cơ hội để luyện tập và tinh chỉnh ngôn ngữ phổ quát. Kết quả cuối cùng của nỗ lực là sự tinh chỉnh NGÔN NGỮ đó mà nhà phát triển ban đầu sẽ mang về và hình thức hóa trong code.

</template>
</Parallel>

<Parallel>
<template #en>

Earlier chapters in this book have presented several dialogs in which developers and domain experts probe for better models. A full-blown brainstorming session is dynamic, unstructured, and incredibly productive.

</template>
<template #vi>

Các chương trước trong sách này đã trình bày một số cuộc đối thoại trong đó các nhà phát triển và chuyên gia domain tìm kiếm các model tốt hơn. Một phiên brainstorm đầy đủ là năng động, không có cấu trúc và vô cùng hiệu quả.

</template>
</Parallel>

