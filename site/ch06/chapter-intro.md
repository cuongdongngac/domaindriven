---
title: "Chapter 6: The Life Cycle of a Domain Object"
description: "Chương 6: Vòng đời của một đối tượng miền"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Paradigm mô hình hóa</span><span class=\"nav-en\">Modeling Paradigms</span></span>"
  link: "/ch05/modeling-paradigms"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Aggregate — khối tổng hợp</span><span class=\"nav-en\">AGGREGATES</span></span>"
  link: "/ch06/aggregates"
---

<BiHeading :level="1" anchor="ch06-title" en="Chapter 6: The Life Cycle of a Domain Object" vi="Chương 6: Vòng đời của một đối tượng miền" />

<Parallel>
<template #en>

Every object has a life cycle. An object is born, it likely goes through various states, and it eventually dies-being either archived or deleted. Of course, many of these are simple, transient objects, created with an easy call to their constructor, used in some computation, and then abandoned to the garbage collector. There is no need to complicate such objects. But other objects have longer lives, not all of which are spent in active memory. They have complex interdependencies with other objects. They go through changes of state to which invariants apply. Managing these objects presents challenges that can easily derail an attempt at MODEL-DRIVEN DESIGN.

</template>
<template #vi>

Mọi đối tượng đều có vòng đời. Một đối tượng được sinh ra, trải qua nhiều trạng thái khác nhau, và cuối cùng chết đi — bị lưu trữ hoặc bị xóa. Tất nhiên, nhiều trong số đó là các đối tượng đơn giản, tạm thời, được tạo ra với một lời gọi dễ dàng đến constructor của chúng, được sử dụng trong một số phép tính, rồi bị bỏ cho bộ thu gom rác. Không cần thiết phải làm phức tạp những đối tượng như vậy. Nhưng các đối tượng khác có vòng đời dài hơn, không phải tất cả đều dành trong bộ nhớ hoạt động. Chúng có những phụ thuộc lẫn nhau phức tạp với các đối tượng khác. Chúng trải qua các thay đổi trạng thái mà các bất biến được áp dụng. Quản lý những đối tượng này đặt ra những thách thức có thể dễ dàng làm chệch hướng một nỗ lực thiết kế hướng mô hình.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch06/misc-017.png" alt="illustration" />

<Parallel>
<template #en>

The challenges fall into two categories.

</template>
<template #vi>

Các thách thức rơi vào hai loại.

</template>
</Parallel>

<Parallel>
<template #en>

1. Maintaining integrity throughout the life cycle
2. Preventing the model from getting swamped by the complexity of managing the life cycle

</template>
<template #vi>

1. Duy trì tính toàn vẹn trong suốt vòng đời
2. Ngăn model bị nhấn chìm bởi sự phức tạp của việc quản lý vòng đời

</template>
</Parallel>

<Parallel>
<template #en>

This chapter will address these issues through three patterns. First, AGGREGATES tighten up the model itself by defining clear ownership and boundaries, avoiding a chaotic, tangled web of objects. This pattern is crucial to maintaining integrity in all phases of the life cycle.

</template>
<template #vi>

Chương này sẽ giải quyết những vấn đề này thông qua ba pattern. Đầu tiên, AGGREGATE siết chặt chính model bằng cách xác định quyền sở hữu và ranh giới rõ ràng, tránh một mạng lưới đối tượng hỗn loạn, rối rắm. Pattern này quan trọng để duy trì tính toàn vẹn trong mọi giai đoạn của vòng đời.

</template>
</Parallel>

<Parallel>
<template #en>

Next, the focus turns to the beginning of the life cycle, using FACTORIES to create and reconstitute complex objects and AGGREGATES, keeping their internal structure encapsulated. Finally, REPOSITORIES address the middle and end of the life cycle, providing the means of finding and retrieving persistent objects while encapsulating the immense infrastructure involved.

</template>
<template #vi>

Tiếp theo, trọng tâm chuyển sang đầu vòng đời, sử dụng FACTORY để tạo và tái tạo các đối tượng phức tạp và AGGREGATE, giữ cấu trúc nội bộ của chúng được đóng gói. Cuối cùng, REPOSITORY giải quyết phần giữa và cuối vòng đời, cung cấp phương tiện tìm kiếm và truy xuất các đối tượng bền vững trong khi đóng gói hạ tầng khổng lồ liên quan.

</template>
</Parallel>

<Parallel>
<template #en>

Although REPOSITORIES and FACTORIES do not themselves come from the domain, they have meaningful roles in the domain design. These constructs complete the MODEL-DRIVEN DESIGN by giving us accessible handles on the model objects.

</template>
<template #vi>

Mặc dù REPOSITORY và FACTORY bản thân chúng không xuất phát từ domain, chúng có các vai trò có ý nghĩa trong thiết kế domain. Những cấu trúc này hoàn chỉnh thiết kế hướng mô hình bằng cách cung cấp cho chúng ta các điểm nắm bắt dễ tiếp cận vào các đối tượng model.

</template>
</Parallel>

<Parallel>
<template #en>

Modeling AGGREGATES and adding FACTORIES and REPOSITORIES to the design gives us the ability to manipulate the model objects systematically and in meaningful units throughout their life cycle. AGGREGATES mark off the scope within which invariants have to be maintained at every stage of the life cycle. FACTORIES and REPOSITORIES operate on AGGREGATES, encapsulating the complexity of specific life cycle transitions.

</template>
<template #vi>

Mô hình hóa AGGREGATE và thêm FACTORY và REPOSITORY vào thiết kế cho chúng ta khả năng thao tác các đối tượng model một cách có hệ thống và theo các đơn vị có ý nghĩa trong suốt vòng đời của chúng. AGGREGATE đánh dấu phạm vi mà trong đó các bất biến phải được duy trì ở mọi giai đoạn của vòng đời. FACTORY và REPOSITORY hoạt động trên AGGREGATE, đóng gói sự phức tạp của các chuyển đổi vòng đời cụ thể.

</template>
</Parallel>
