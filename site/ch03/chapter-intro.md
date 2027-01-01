---
title: "Chapter 3: Binding Model and Implementation"
description: "Chương 3: Gắn kết mô hình với phần cài đặt"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Mô hình mang tính giải thích</span><span class=\"nav-en\">Explanatory Models</span></span>"
  link: "/ch02/explanatory-models"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Thiết kế hướng mô hình (model-driven design)</span><span class=\"nav-en\">MODEL-DRIVEN DESIGN</span></span>"
  link: "/ch03/model-driven-design"
---

<BiHeading :level="1" anchor="ch03-title" en="Chapter 3: Binding Model and Implementation" vi="Chương 3: Gắn kết mô hình với phần cài đặt" />

<Parallel>
<template #en>

The first thing I saw as I walked through the door was a complete class diagram printed on large sheets of paper that covered a large wall. It was my first day on a project in which smart people had spent months carefully researching and developing a detailed model of the domain. The typical object in the model had intricate associations with three or four other objects, and this web of associations had few natural borders. In this respect, the analysts had been true to the nature of the domain.

</template>
<template #vi>

Thứ đầu tiên tôi nhìn thấy khi bước vào cửa là một sơ đồ lớp hoàn chỉnh được in trên những tờ giấy khổ lớn trải kín cả một bức tường. Đó là ngày đầu tiên tôi tham gia dự án mà những người có năng lực đã dành hàng tháng để nghiên cứu kỹ lưỡng và xây dựng một domain model chi tiết. Mỗi đối tượng điển hình trong model đều có những liên kết phức tạp với ba hay bốn đối tượng khác, và mạng lưới liên kết ấy gần như không có ranh giới tự nhiên nào. Về điểm này, các nhà phân tích đã phản ánh đúng bản chất của domain.

</template>
</Parallel>

<Parallel>
<template #en>

As overwhelming as the wall-size diagram was, the model did capture some knowledge. After a moderate amount of study, I learned quite a bit (though that learning was hard to direct-much like randomly browsing the Web). I was more troubled to find that my study gave no insight into the application's code and design.

</template>
<template #vi>

Dù bản sơ đồ chiếm cả bức tường trông có vẻ áp đảo, model vẫn nắm bắt được một lượng tri thức nhất định. Sau một thời gian nghiên cứu vừa phải, tôi học được khá nhiều — dù việc học đó khó định hướng, chẳng khác gì lướt Web ngẫu nhiên. Điều khiến tôi lo ngại hơn là quá trình đó không giúp tôi hiểu gì thêm về code và thiết kế của ứng dụng.

</template>
</Parallel>

<Parallel>
<template #en>

When the developers had begun implementing the application, they had quickly discovered that the tangle of associations, although navigable by a human analyst, didn't translate into storable, retrievable units that could be manipulated with transactional integrity. Mind you, this project was using an object database, so the developers didn't even have to face the challenges of mapping objects into relational tables. At a fundamental level, the model did not provide a guide to implementation.

</template>
<template #vi>

Khi các lập trình viên bắt đầu triển khai ứng dụng, họ nhanh chóng nhận ra rằng mạng lưới liên kết chằng chịt kia — dù một nhà phân tích có thể duyệt qua được — lại không chuyển thành những đơn vị có thể lưu trữ, truy xuất và thao tác với tính toàn vẹn giao dịch. Cần lưu ý rằng dự án này dùng một cơ sở dữ liệu hướng đối tượng, nên các lập trình viên thậm chí không phải đối mặt với bài toán ánh xạ đối tượng vào bảng quan hệ. Ở mức căn bản nhất, model không cung cấp bất kỳ hướng dẫn nào cho việc cài đặt.

</template>
</Parallel>

<Parallel>
<template #en>

Because the model was "correct," the result of extensive collaboration between technical analysts and business experts, the developers reached the conclusion that conceptually based objects could not be the foundation of their design. So they proceeded to develop an ad hoc design. Their design did use a few of the same class names and attributes for data storage, but it was not based on the existing, or any, model.

</template>
<template #vi>

Vì model được coi là "đúng" — sản phẩm của quá trình cộng tác sâu rộng giữa các nhà phân tích kỹ thuật và chuyên gia nghiệp vụ — các lập trình viên kết luận rằng những đối tượng mang tính khái niệm không thể là nền tảng cho thiết kế của họ. Vậy là họ tiến hành xây dựng một thiết kế tùy ứng (ad hoc). Thiết kế đó có dùng một vài tên lớp và thuộc tính giống với model để lưu dữ liệu, nhưng hoàn toàn không dựa trên model hiện có — hay bất kỳ model nào cả.

</template>
</Parallel>

<Parallel>
<template #en>

The project had a domain model, but what good is a model on paper unless it directly aids the development of running software?

</template>
<template #vi>

Dự án có một domain model, nhưng một model trên giấy có ích gì nếu nó không trực tiếp hỗ trợ việc phát triển phần mềm chạy được?

</template>
</Parallel>

<Parallel>
<template #en>

A few years later, I saw the same end result come from a completely different process. This project was to replace an existing C++ application with a new design implemented in Java. The old application had been hacked together without any regard for object modeling. The design of the old application, if there was one, had accreted as one capability after another had been laid on top of the existing code, without any noticeable generalization or abstraction.

</template>
<template #vi>

Vài năm sau, tôi thấy kết quả tương tự xuất hiện từ một quy trình hoàn toàn khác. Dự án lần này là thay thế một ứng dụng C++ cũ bằng một thiết kế mới viết bằng Java. Ứng dụng cũ được ghép lại không theo bất kỳ nguyên tắc mô hình hóa đối tượng nào. Thiết kế của nó — nếu có thể gọi là thiết kế — được tích lũy dần khi tính năng này nối tiếp tính năng khác chồng lên code hiện có, không có bất kỳ sự tổng quát hóa hay trừu tượng hóa nào đáng kể.

</template>
</Parallel>

<Parallel>
<template #en>

The eerie thing was that the end products of the two processes were very similar! Both had functionality, but were bloated, very hard to understand, and eventually unmaintainable. Though the implementations had, in places, a kind of directness, you couldn't gain much insight about the purpose of the system by reading the code. Neither process took any advantage of the object paradigm available in their development environment, except as fancy data structures.

</template>
<template #vi>

Điều kỳ lạ là sản phẩm cuối của hai quy trình lại rất giống nhau! Cả hai đều có chức năng, nhưng đều cồng kềnh, rất khó hiểu và cuối cùng không thể bảo trì được. Dù ở một số chỗ code có vẻ trực tiếp, bạn không thể hiểu được mục đích của hệ thống chỉ bằng cách đọc code. Cả hai quy trình đều không tận dụng được paradigm hướng đối tượng sẵn có trong môi trường phát triển của họ, ngoài việc dùng nó như một cấu trúc dữ liệu cao cấp hơn.

</template>
</Parallel>

<Parallel>
<template #en>

Models come in many varieties and serve many roles, even those restricted to the context of a software development project. Domaindriven design calls for a model that doesn't just aid early analysis but is the very foundation of the design. This approach has some important implications for the code. What is less obvious is that domaindriven design requires a different approach to modeling . . . .

</template>
<template #vi>

Model tồn tại dưới nhiều dạng và phục vụ nhiều vai trò khác nhau, kể cả trong phạm vi hẹp của một dự án phần mềm. Domain-driven design đòi hỏi một model không chỉ hỗ trợ phân tích giai đoạn đầu mà còn là nền tảng thực sự của thiết kế. Cách tiếp cận này có những hệ quả quan trọng đối với code. Điều ít hiển nhiên hơn là domain-driven design đòi hỏi một cách tiếp cận khác với việc mô hình hóa. . . .

</template>
</Parallel>
