---
title: "Executable Bedrock"
description: "Nền móng khả thi (executable bedrock)"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Tài liệu thiết kế dạng văn bản</span><span class=\"nav-en\">Written Design Documents</span></span>"
  link: "/ch02/written-design-documents"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Mô hình mang tính giải thích</span><span class=\"nav-en\">Explanatory Models</span></span>"
  link: "/ch02/explanatory-models"
---

<BiHeading anchor="executable-bedrock" en="Executable Bedrock" vi="Nền móng khả thi (executable bedrock)" />

<Parallel>
<template #en>

Now let's examine the choice of the XP community and some others, to rely almost exclusively on the executable code and its tests. Much of this book discusses ways to make the code convey meaning through a MODEL-DRIVEN DESIGN (see Chapter 3). Well-written code can be very communicative, but the message it communicates is not guaranteed to be accurate. Oh, the reality of the behavior caused by a section of code is inescapable. But a method name can be ambiguous, misleading, or out of date compared to the internals of the method. The assertions in a test are rigorous, but the story told by variable names and the organization of the code is not. Good programming style keeps this connection as direct as possible, but it is still an exercise in self-discipline. It takes fastidiousness to write code that doesn't just do the right thing but also says the right thing.

</template>
<template #vi>

Giờ hãy xét lựa chọn của cộng đồng XP và một số người khác: dựa gần như độc quyền vào code chạy được cùng các kiểm thử của nó. Phần lớn cuốn sách bàn các cách khiến code chuyển được nghĩa thông qua một thiết kế hướng mô hình (model-driven design — xem Chương 3). Code viết tốt có thể rất dễ giao tiếp, nhưng thông điệp nó chuyển chưa chắc đã chính xác. Ồ, thực tại của hành vi do một đoạn code gây ra thì không chối được. Nhưng một tên phương thức có thể mơ hồ, gây lệch hướng, hoặc cũ date so với ruột của phương thức. Các assertion trong một kiểm thử thì chặt, nhưng câu chuyện do tên biến và cách tổ chức code kể thì không. Phong cách lập trình tốt giữ kết nối này thẳng nhất có thể, song đó vẫn là bài tập kỷ luật tự thân. Phải thật kỹ tính mới viết nổi loại code không chỉ làm đúng việc mà còn nói đúng điều.

</template>
</Parallel>

<Parallel>
<template #en>

Elimination of those discrepancies is a major selling point of approaches such as declarative design (discussed in Chapter 10), in which a statement of the purpose of a program element determines its actual behavior in the program. The drive to generate programs from UML is partly motivated by this, though it generally hasn't worked out well so far.

</template>
<template #vi>

Việc triệt tiêu những lệch pha ấy là một điểm bán hàng chủ chốt của các hướng tiếp cận như thiết kế khai báo (sẽ bàn ở Chương 10), nơi một phát biểu về dụng ý của một phần tử chương trình quyết định hành vi thực của nó trong chương trình. Cuộc đổ xô sinh chương trình từ UML một phần cũng bắt từ động cơ này, dù tổng thể vẫn chưa thành công mấy cho tới giờ.

</template>
</Parallel>

<Parallel>
<template #en>

Still, while even code can mislead, it is closer to the ground than other documents. Aligning the behavior, intent, and message of code using current standard technology requires discipline and a certain way of thinking about design (discussed at length in Part III). To communicate effectively, the code must be based on the same language used to write the requirements-the same language that the developers speak with each other and with domain experts.

</template>
<template #vi>

Tuy vậy, dù code vẫn có thể dẫn lệch, nó nằm gần mặt đất hơn mọi loại tài liệu khác. Việc chỉnh hàng hành vi, dụng ý và thông điệp của code bằng công nghệ chuẩn hiện nay đòi kỷ luật và một cách nghĩ nhất định về thiết kế (được bàn kỹ trong Phần III). Muốn giao tiếp hiệu quả, code phải dựa trên đúng ngôn ngữ đã viết nên các yêu cầu — cùng ngôn ngữ mà lập trình viên dùng với nhau và với chuyên gia domain.

</template>
</Parallel>
