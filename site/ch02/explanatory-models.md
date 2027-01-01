---
title: "Explanatory Models"
description: "Mô hình mang tính giải thích"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Nền móng khả thi (executable bedrock)</span><span class=\"nav-en\">Executable Bedrock</span></span>"
  link: "/ch02/executable-bedrock"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 3: Gắn kết mô hình với phần cài đặt</span><span class=\"nav-en\">Chapter 3: Binding Model and Implementation</span></span>"
  link: "/ch03/chapter-intro"
---

<BiHeading anchor="explanatory-models" en="Explanatory Models" vi="Mô hình mang tính giải thích (explanatory model)" />

<Parallel>
<template #en>

The thrust of this book is that one model should underlie implementation, design, and team communication. Having separate models for these separate purposes poses a hazard.

</template>
<template #vi>

Hướng chủ đạo của cuốn sách này là chỉ một model nên làm nền cho phần cài đặt, thiết kế và giao tiếp của đội. Việc dựng các model riêng cho những mục đích rời rạc ấy tiềm ẩn nguy cơ.

</template>
</Parallel>

<Parallel>
<template #en>

Models can also be valuable as education aids to teach about the domain. The model that drives the design is one view of the domain, but it may aid learning to have other views, used only as educational tools, to communicate general knowledge of the domain. For this purpose, people can use pictures or words that convey other kinds of models unrelated to software design.

</template>
<template #vi>

Model cũng có thể giá trị với vai công cụ giáo dục dạy về domain. Model dẫn dắt thiết kế là một cách nhìn domain, nhưng việc có thêm những cách nhìn khác — chỉ dùng làm công cụ dạy học, để truyền đạt tri thức tổng quát về domain — có thể đỡ việc học. Vì mục đích này, người ta có thể dùng tranh hoặc chữ chuyển tải những loại model khác, không dính tới thiết kế phần mềm.

</template>
</Parallel>

<Parallel>
<template #en>

One particular reason that other models are needed is scope. The technical model that drives the software development process must be strictly pared down to the necessary minimum to fulfill its functions. An explanatory model can include aspects of the domain that provide context that clarifies the more narrowly scoped model.

</template>
<template #vi>

Một lý do riêng khiến cần các model khác chính là phạm vi. Model kỹ thuật dẫn dắt tiến trình phát triển phần mềm buộc phải gọt xuống đúng mức tối thiểu cần thiết để làm tròn chức năng. Một mô hình giải thích thì có thể chứa những phương diện của domain trao bối cảnh làm sáng tỏ model có phạm vi hẹp hơn.

</template>
</Parallel>

<Parallel>
<template #en>

Explanatory models offer the freedom to create much more communicative styles tailored to a particular topic. Visual metaphors used by the domain experts in a field often present clearer explanations, educating developers and harmonizing experts. Explanatory models also present the domain in a way that is simply different, and multiple, diverse explanations help people learn.

</template>
<template #vi>

Mô hình giải thích trao sự tự do tạo ra những phong cách truyền đạt hơn hẳn, được may đo cho từng đề tài riêng. Những ẩn dụ hình ảnh mà chuyên gia domain trong một lĩnh vực vẫn dùng thường đưa ra lời giải thích rõ hơn, giáo dục lập trình viên và hòa hợp các chuyên gia. Mô hình giải thích còn trình bày domain theo một cách đơn giản là khác đi, và nhiều lời giải thích đa dạng giúp người ta học.

</template>
</Parallel>

<Parallel>
<template #en>

There is no need for explanatory models to be object models, and it is generally best if they are not. It is actually helpful to avoid UML in these models, to avoid any false impression of correspondence with the software design. Even though the explanatory model and the model that drives design do often correspond, the similarities will seldom be exact. To avoid confusion, everyone must be conscious of the distinction.

</template>
<template #vi>

Chẳng có lý do gì để mô hình giải thích phải là model đối tượng, và nói chung tốt nhất là không. Tránh dùng UML trong các model này thực ra còn có lợi, để tránh mọi ấn tượng sai lầm về sự tương ứng với thiết kế phần mềm. Dù mô hình giải thích và model dẫn dắt thiết kế thường vẫn tương ứng nhau, sự tương đồng hiếm khi chính xác từng ly. Muốn khỏi rối, ai cũng phải ý thức ranh giới này.

</template>
</Parallel>

<BiHeading anchor="explanatory-models-s1" en="Example" vi="Ví dụ" />

<BiHeading anchor="explanatory-models-s2" en="Shipping Operations and Routes" vi="Vận hành vận tải và hành trình" />

<Parallel>
<template #en>

Consider an application that tracks cargos for a shipping company. The model includes a detailed view of how port operations and vessel voyages are assembled into an operational plan for a cargo (a "route"). But to the uninitiated, a class diagram may not be very illuminating.

</template>
<template #vi>

Hãy xét một application theo dõi container cho một hãng vận tải. Model gồm một cách nhìn chi tiết về việc các thao tác cảng và các chuyến tàu được lắp thành một kế hoạch vận hành cho lô hàng (một "hành trình"). Nhưng với người ngoài nghề, một sơ đồ lớp có thể chẳng sáng tỏ là mấy.

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="2.4">Figure 2.4</FigRef> A class diagram for a shipping route

</template>
<template #vi>

<FigRef figs="2.4">Hình 2.4</FigRef> Sơ đồ lớp cho một hành trình vận tải

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="2.5">Figure 2.5</FigRef> An explanatory model for a shipping route

</template>
<template #vi>

<FigRef figs="2.5">Hình 2.5</FigRef> Một mô hình giải thích cho hành trình vận tải

</template>
</Parallel>

<figure id="fig-2-5" data-figs="2.5">
  <img src="/figs/ch02/fig-2-5.png" alt="Fig. 2.5" />
  <figcaption><strong>Fig. 2.5</strong> An explanatory model for a shipping route<br><strong>Hình 2.5</strong> Một mô hình giải thích cho hành trình vận tải</figcaption>
</figure>

<Parallel>
<template #en>

In such a case, an explanatory model can help team members understand what the class diagram actually means. Here is another way of looking at the same concepts:

</template>
<template #vi>

Trong trường hợp như vậy, một mô hình giải thích có thể giúp các thành viên đội hiểu sơ đồ lớp thực sự nghĩa là gì. Đây là một cách khác để nhìn cùng các khái niệm ấy:

</template>
</Parallel>

<figure id="fig-2-4" data-figs="2.4">
  <img src="/figs/ch02/fig-2-4.png" alt="Fig. 2.4" />
  <figcaption><strong>Fig. 2.4</strong> A class diagram for a shipping route<br><strong>Hình 2.4</strong> Sơ đồ lớp cho một hành trình vận tải</figcaption>
</figure>

<Parallel>
<template #en>

Each line in <FigRef figs="2.5">Figure 2.5</FigRef> represents either a port operation (loading or unloading the cargo), or cargo sitting in storage on the ground, or cargo sitting on a ship en route. This does not correspond in detail with the class diagram, but it reinforces key points from the domain.

</template>
<template #vi>

Mỗi dòng trong <FigRef figs="2.5">Hình 2.5</FigRef> đại diện hoặc một thao tác cảng (nạp hay dỡ lô hàng), hoặc hàng đang nằm trong kho trên bờ, hoặc hàng đang nằm trên tàu giữa đường. Điều này không tương ứng chi tiết với sơ đồ lớp, nhưng nó gia cố những điểm then chốt từ domain.

</template>
</Parallel>

<Parallel>
<template #en>

This sort of diagram, along with natural language explanations of the model it represents, can help developers and domain experts alike understand the more rigorous software model diagrams. Together they are easier to understand than either view alone.

</template>
<template #vi>

Kiểu sơ đồ này, cùng những lời giải thích bằng ngôn ngữ tự nhiên về model mà nó đại diện, có thể giúp lập trình viên lẫn chuyên gia domain hiểu những sơ đồ model phần mềm chặt chẽ hơn. Ghép lại, chúng dễ hiểu hơn hẳn so với riêng lẻ từng cách nhìn.

</template>
</Parallel>
