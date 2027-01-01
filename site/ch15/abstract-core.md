---
title: "ABSTRACT CORE"
description: "Abstract Core — lõi trừu tượng"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Segregated Core — tách lõi</span><span class=\"nav-en\">SEGREGATED CORE</span></span>"
  link: "/ch15/segregated-core"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Mô hình sâu là kết quả của chưng cất</span><span class=\"nav-en\">Deep Models Distill</span></span>"
  link: "/ch15/deep-models-distill"
---

<BiHeading anchor="abstract-core" en="ABSTRACT CORE" vi="Abstract Core — lõi trừu tượng" />

<img class="fig-inline" src="/figs/ch15/misc-084.png" alt="illustration" />

<Parallel>
<template #en>

Even the CORE DOMAIN model usually has so much detail that communicating the big picture can be difficult.

</template>
<template #vi>

Ngay cả model của CORE DOMAIN thường cũng chứa nhiều chi tiết đến mức truyền đạt bức tranh toàn cảnh có thể khó.

</template>
</Parallel>



<Parallel>
<template #en>

We usually deal with a large model by breaking it into narrower subdomains that are small enough to be grasped and placing them in separate MODULES. This reductive style of packaging often works to make a complicated model manageable. But sometimes creating separate MODULES can obscure or even complicate the interactions between the subdomains.

</template>
<template #vi>

Ta thường xử lý một model lớn bằng cách bẻ nó thành các subdomain hẹp hơn, đủ nhỏ để nắm bắt, và đặt vào các MODULE riêng. Phong cách đóng gói theo chiều giản lược này thường chạy: nó làm một model phức tạp trở nên quản lý được. Nhưng đôi khi việc tạo các MODULE riêng lại che khuất, thậm chí làm phức tạp thêm, tương tác giữa các subdomain.

</template>
</Parallel>

<Parallel>
<template #en>

When there is a lot of interaction between subdomains in separate MODULES, either many references will have to be created between MODULES, which defeats much of the value of the partitioning, or the interaction will have to be made indirect, which makes the model obscure.

</template>
<template #vi>

Khi có rất nhiều tương tác giữa các subdomain nằm trong các MODULE riêng, thì hoặc nhiều tham chiếu phải được tạo giữa các MODULE — điều đánh mất nhiều giá trị của việc phân vùng — hoặc tương tác phải bị làm gián tiếp, làm model tối tăm.

</template>
</Parallel>

<Parallel>
<template #en>

Consider slicing horizontally rather than vertically. Polymorphism gives us the power to ignore a lot of the detailed variation among instances of an abstract type. If most of the interactions across MODULES can be expressed at the level of polymorphic interfaces, it may make sense to refactor these types into a special CORE MODULE.

</template>
<template #vi>

Hãy cân nhắc cắt theo chiều ngang thay vì chiều dọc. Tính đa hình cho ta sức mạnh bỏ qua phần lớn biến thể chi tiết giữa các instance của một kiểu trừu tượng. Nếu phần lớn tương tác xuyên MODULE diễn đạt được ở mức các interface đa hình, thì có thể hợp lý khi tái cấu trúc các kiểu ấy thành một CORE MODULE đặc biệt.

</template>
</Parallel>

<Parallel>
<template #en>

We are not looking for a technical trick here. This is a valuable technique only when the polymorphic interfaces correspond to fundamental concepts in the domain. In that case, separating these abstractions decouples the MODULES while distilling a smaller and more cohesive CORE DOMAIN.

</template>
<template #vi>

Ta không tìm mẹo kỹ thuật ở đây. Đây là kỹ thuật có giá trị chỉ khi các interface đa hình tương ứng với các khái niệm căn bản trong domain. Khi đó, tách các trừu tượng này ra làm rời các MODULE, đồng thời chưng cất ra một CORE DOMAIN nhỏ hơn và gắn kết hơn.

</template>
</Parallel>

<Parallel>
<template #en>

Therefore:

</template>
<template #vi>

Vậy nên:

</template>
</Parallel>

<Parallel>
<template #en>

Identify the most fundamental concepts in the model and factor them into distinct classes, abstract classes, or interfaces. Design this abstract model so that it expresses most of the interaction between significant components. Place this abstract overall model in its own MODULE, while the specialized, detailed implementation classes are left in their own MODULES defined by subdomain.

</template>
<template #vi>

Xác định những khái niệm căn bản nhất trong model và tách chúng vào các class, abstract class, hoặc interface riêng. Thiết kế model trừu tượng này sao cho nó diễn đạt phần lớn tương tác giữa các thành phần trọng yếu. Đặt model trừu tượng tổng thể ấy vào MODULE riêng của nó, còn các class cài đặt chuyên biệt, chi tiết ở lại MODULE riêng của từng subdomain.

</template>
</Parallel>

<Parallel>
<template #en>

Most of the specialized classes will now reference the ABSTRACT CORE MODULE but not the other specialized MODULES. The ABSTRACT CORE gives a succinct view of the main concepts and their interactions.

</template>
<template #vi>

Giờ phần lớn các class chuyên biệt sẽ tham chiếu ABSTRACT CORE MODULE chứ không tham chiếu các MODULE chuyên biệt khác. ABSTRACT CORE cho một cái nhìn cô đọng về các khái niệm chính và tương tác giữa chúng.

</template>
</Parallel>

<Parallel>
<template #en>

The process of factoring out the ABSTRACT CORE is not mechanical. For example, if all the classes that were frequently referenced across MODULES were automatically moved into a separate MODULE, the likely result would be a meaningless mess. Modeling an ABSTRACT CORE requires a deep understanding of the key concepts and the roles they play in the major interactions of the system. In other words, it is an example of refactoring to deeper insight. And it usually requires considerable redesign.

</template>
<template #vi>

Quá trình tách ABSTRACT CORE không phải máy móc. Chẳng hạn, nếu mọi class thường xuyên bị tham chiếu xuyên MODULE được tự động chuyển vào một MODULE riêng, kết quả nhiều khả năng là một mớ vô nghĩa. Mô hình hóa một ABSTRACT CORE đòi hiểu biết sâu về các khái niệm then chốt và vai trò của chúng trong các tương tác chủ yếu của hệ thống. Nói cách khác, nó là một ví dụ về tái cấu trúc hướng tới hiểu biết sâu hơn. Và nó thường đòi thiết kế lại đáng kể.

</template>
</Parallel>

<Parallel>
<template #en>

The ABSTRACT CORE should end up looking a lot like the distillation document (if both were used on the same project, and the distillation document had evolved with the application as insight deepened). Of course, the ABSTRACT CORE will be written in code, and therefore more rigorous and more complete.

</template>
<template #vi>

ABSTRACT CORE rốt cuộc trông rất giống tài liệu chưng cất (nếu cả hai cùng được dùng trong một dự án, và tài liệu chưng cất tiến hóa cùng ứng dụng khi hiểu biết sâu dần). Dĩ nhiên ABSTRACT CORE được viết bằng code, nên nghiêm ngặt và đầy đủ hơn.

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

