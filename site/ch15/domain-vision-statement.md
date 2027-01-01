---
title: "DOMAIN VISION STATEMENT"
description: "Tuyên ngôn tầm nhìn miền"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Generic Subdomain — miền phụ phổ thông</span><span class=\"nav-en\">GENERIC SUBDOMAINS</span></span>"
  link: "/ch15/generic-subdomains"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Làm nổi bật phần Core</span><span class=\"nav-en\">HIGHLIGHTED CORE</span></span>"
  link: "/ch15/highlighted-core"
---

<BiHeading anchor="domain-vision-statement" en="DOMAIN VISION STATEMENT" vi="Tuyên ngôn tầm nhìn miền" />

<Parallel>
<template #en>

At the beginning of a project, the model usually doesn't even exist, yet the need to focus its development is already there. In later stages of development, there is a need for an explanation of the value of the system that does not require an in-depth study of the model. Also, the critical aspects of the domain model may span multiple BOUNDED CONTEXTS, but by definition these distinct models can't be structured to show their common focus.

</template>
<template #vi>

Đầu dự án, model thường thậm chí chưa tồn tại, nhưng nhu cầu tập trung sự phát triển của nó đã có sẵn. Ở giai đoạn sau của phát triển, có nhu cầu về một lời giải thích giá trị của hệ thống mà không đòi hỏi nghiên cứu model sâu. Ngoài ra, các khía cạnh then chốt của domain model có thể trải qua nhiều BOUNDED CONTEXT, mà theo định nghĩa các model riêng biệt ấy không thể được cấu trúc để thể hiện cùng một tiêu điểm.

</template>
</Parallel>

<Parallel>
<template #en>

Many project teams write "vision statements" for management. The best of these documents lay out the specific value the application will bring to the organization. Some mention the creation of the domain model as a strategic asset. Usually the vision statement document is abandoned after the project gets funding, and it is never used in the actual development process or even read by the technical staff.

</template>
<template #vi>

Nhiều nhóm dự án viết "tuyên ngôn tầm nhìn" cho ban quản lý. Những bản tốt nhất trong số đó trình bày giá trị cụ thể mà ứng dụng sẽ mang lại cho tổ chức. Vài bản nhắc tới việc tạo domain model như một tài sản chiến lược. Thường thì tài liệu tuyên ngôn tầm nhìn bị bỏ rơi sau khi dự án có kinh phí, và không bao giờ được dùng trong tiến trình phát triển thực, thậm chí còn chẳng được nhân sự kỹ thuật đọc.

</template>
</Parallel>

<Parallel>
<template #en>

A DOMAIN VISION STATEMENT is modeled after such documents, but it focuses on the nature of the domain model and how it is valuable to the enterprise. It can be used directly by the management and technical staff during all phases of development to guide resource allocation, to guide modeling choices, and to educate team members. If the domain model serves many masters, this document can show how their interests are balanced.

</template>
<template #vi>

Một DOMAIN VISION STATEMENT được dựng theo mẫu của những tài liệu ấy, nhưng nó tập trung vào bản chất của domain model và giá trị của nó đối với doanh nghiệp. Nó có thể được dùng trực tiếp bởi quản lý và nhân sự kỹ thuật trong mọi giai đoạn phát triển, để dẫn dắt phân bổ nguồn lực, dẫn dắt các lựa chọn mô hình hóa, và giáo dục thành viên nhóm. Nếu domain model phục vụ nhiều chủ, tài liệu này có thể cho thấy lợi ích của họ được cân bằng ra sao.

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

Write a short description (about one page) of the CORE DOMAIN and the value it will bring, the "value proposition." Ignore those aspects that do not distinguish this domain model from others. Show how the domain model serves and balances diverse interests. Keep it narrow. Write this statement early and revise it as you gain new insight.

</template>
<template #vi>

Viết một mô tả ngắn (chừng một trang) về CORE DOMAIN và giá trị nó sẽ mang lại — "đề án giá trị". Bỏ qua những khía cạnh không làm domain model này khác biệt so với các model khác. Cho thấy domain model phục vụ và cân bằng những lợi ích đa dạng thế nào. Giữ nó hẹp. Viết tuyên ngôn này sớm và hiệu chỉnh nó khi bạn có hiểu biết mới.

</template>
</Parallel>

<Parallel>
<template #en>

A DOMAIN VISION STATEMENT can be used as a guidepost that keeps the development team headed in a common direction in the ongoing process of distilling the model and code itself. It can be shared with nontechnical team members, management, and even customers (except where it contains proprietary information, of course).

</template>
<template #vi>

Một DOMAIN VISION STATEMENT có thể được dùng như cột mốc dẫn đường, giữ nhóm phát triển cùng một hướng trong tiến trình đang diễn ra của việc chưng cất chính model và code. Nó có thể được chia sẻ với các thành viên phi kỹ thuật, quản lý, và cả khách hàng (trừ phi nó chứa thông tin độc quyền, dĩ nhiên).

</template>
</Parallel>

<Parallel>
<template #en>

**This is part of a DOMAIN VISION STATEMENT**

</template>
<template #vi>

**Đây là một phần của DOMAIN VISION STATEMENT**

</template>
</Parallel>

<Parallel>
<template #en>

**This, though important, is not part of a DOMAIN VISION STATEMENT**

</template>
<template #vi>

**Cái này, dù quan trọng, không thuộc DOMAIN VISION STATEMENT**

</template>
</Parallel>

<BiHeading anchor="domain-vision-statement-s1" en="Airline Booking System" vi="Hệ thống đặt vé máy bay" />

<Parallel>
<template #en>

The model can represent passenger priorities and airline booking strategies and balance these based on flexible policies. The model of a passenger should reflect the "relationship" the airline is striving to develop with repeat customers. Therefore, it should represent the history of the passenger in useful condensed form, participation in special programs, affiliation with strategic corporate clients, and so on.

</template>
<template #vi>

Model có thể biểu diễn độ ưu tiên hành khách và chiến lược đặt chỗ của hãng bay, và cân bằng hai thứ đó dựa trên các chính sách linh hoạt. Model của hành khách nên phản ánh "mối quan hệ" mà hãng đang cố xây dựng với khách quen. Vì vậy, nó nên biểu diễn lịch sử của hành khách ở dạng cô đọng hữu ích, sự tham gia các chương trình đặc biệt, quan hệ với các khách hàng doanh nghiệp chiến lược, v.v.

</template>
</Parallel>

<Parallel>
<template #en>

Different roles of different users (such as passenger, agent, manager) are represented to enrich the model of relationships and to feed necessary information to the security framework.

</template>
<template #vi>

Các vai trò khác nhau của những người dùng khác nhau (như hành khách, đại lý, quản lý) được biểu diễn nhằm làm giàu model quan hệ và bơm thông tin cần thiết cho framework an ninh.

</template>
</Parallel>

<Parallel>
<template #en>

Model should support efficient route/seat search and integration with other established flight booking systems.

</template>
<template #vi>

Model nên hỗ trợ việc tìm lộ trình/ghế hiệu quả và tích hợp với các hệ thống đặt chuyến bay đã thiết lập khác.

</template>
</Parallel>

<BiHeading anchor="domain-vision-statement-s2" en="Airline Booking System" vi="Hệ thống đặt vé máy bay" />

<Parallel>
<template #en>

The UI should be streamlined for expert users but accessible to first-time users.

</template>
<template #vi>

UI nên được tinh gọn cho người dùng chuyên nghiệp nhưng vẫn dễ tiếp cận với người dùng lần đầu.

</template>
</Parallel>

<Parallel>
<template #en>

Access will be offered over the Web, by data transfer to other systems, and maybe through other UIs, so interface will be designed around XML with transformation layers to serve Web pages or translate to other systems.

</template>
<template #vi>

Truy cập sẽ được cung cấp qua Web, bằng truyền dữ liệu sang hệ thống khác, và có khi qua các UI khác, nên interface sẽ được thiết kế quanh XML cùng các tầng biến đổi để phục vụ trang Web hoặc dịch sang hệ thống khác.

</template>
</Parallel>

<Parallel>
<template #en>

A colorful animated version of the logo needs to be cached on the client machine so that it can come up quickly on future visits.

</template>
<template #vi>

Một bản logo động nhiều màu cần được lưu đệm trên máy client để những lần ghé sau nó hiện lên nhanh.

</template>
</Parallel>

<Parallel>
<template #en>

When customer submits a reservation, make visual confirmation within 5 seconds.

</template>
<template #vi>

Khi khách hàng gửi một đặt chỗ, hãy đưa ra xác nhận thị giác trong vòng 5 giây.

</template>
</Parallel>

<Parallel>
<template #en>

A security framework will authenticate a user's identity and then limit access to specific features based on privileges assigned to defined user roles.

</template>
<template #vi>

Một framework an ninh sẽ xác thực bản sắc người dùng, rồi hạn chế truy cập các tính năng cụ thể dựa trên các quyền được gán cho những vai trò người dùng đã định nghĩa.

</template>
</Parallel>

<Parallel>
<template #en>

**This is part of a DOMAIN**

</template>
<template #vi>

**Đây là một phần của DOMAIN**

</template>
</Parallel>

<Parallel>
<template #en>

VISION STATEMENT

</template>
<template #vi>

VISION STATEMENT

</template>
</Parallel>

<Parallel>
<template #en>

**This, though important, is not part of a**

</template>
<template #vi>

**Cái này, dù quan trọng, không thuộc một**

</template>
</Parallel>

<Parallel>
<template #en>

DOMAIN VISION STATEMENT

</template>
<template #vi>

DOMAIN VISION STATEMENT

</template>
</Parallel>

<BiHeading anchor="domain-vision-statement-s3" en="Semiconductor Factory Automation" vi="Tự động hóa nhà máy bán dẫn" />

<Parallel>
<template #en>

The domain model will represent the status of materials and equipment within a wafer fab in such a way that necessary audit trails can be provided and automated product routing can be supported.

</template>
<template #vi>

Domain model sẽ biểu diễn trạng thái của vật liệu và thiết bị trong một nhà màng bán dẫn theo cách cung cấp được các chuỗi truy vết kiểm toán cần thiết và hỗ trợ được việc định tuyến sản phẩm tự động.

</template>
</Parallel>

<Parallel>
<template #en>

The model will not include the human resources required in the process, but must allow selective process automation through recipe download.

</template>
<template #vi>

Model sẽ không bao gồm nguồn nhân lực cần có trong quy trình, nhưng phải cho phép tự động hóa có chọn lọc quy trình thông qua việc tải recipe xuống.

</template>
</Parallel>

<Parallel>
<template #en>

The representation of the state of the factory should be comprehensible to human managers, to give them deeper insight and support better decision making.

</template>
<template #vi>

Sự biểu diễn trạng thái nhà máy nên hiểu được đối với những quản lý con người, để mang lại cho họ hiểu biết sâu hơn và hỗ trợ việc ra quyết định tốt hơn.

</template>
</Parallel>

<BiHeading anchor="domain-vision-statement-s4" en="Semiconductor Factory Automation" vi="Tự động hóa nhà máy bán dẫn" />

<Parallel>
<template #en>

The software should be Web enabled through a servlet, but structured to allow alternative interfaces.

</template>
<template #vi>

Phần mềm nên được bật khả năng Web qua một servlet, nhưng được cấu trúc để cho phép các interface thay thế.

</template>
</Parallel>

<Parallel>
<template #en>

Industry-standard technologies should be used whenever possible to avoid in-house development and maintenance costs and to maximize access to outside expertise. Open source solutions are preferred (such as Apache Web server).

</template>
<template #vi>

Nên dùng các công nghệ chuẩn ngành bất cứ khi nào có thể, để tránh chi phí phát triển và bảo trì nội bộ và tối đa hóa khả năng tiếp cận chuyên gia bên ngoài.Ưu tiên các giải pháp mã nguồn mở (như Apache Web server).

</template>
</Parallel>

<Parallel>
<template #en>

The Web server will run on a dedicated server. The application will run on a single dedicated server.

</template>
<template #vi>

Web server sẽ chạy trên một máy chủ riêng. Ứng dụng sẽ chạy trên một máy chủ riêng duy nhất.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch15/misc-080.png" alt="illustration" />

<Parallel>
<template #en>

A DOMAIN VISION STATEMENT gives the team a shared direction. Some bridge between the high-level STATEMENT and the full detail of the code or model will usually be needed . . . .

</template>
<template #vi>

Một DOMAIN VISION STATEMENT trao cho nhóm một hướng đi chung. Thường vẫn sẽ cần một cây cầu giữa STATEMENT cấp cao và toàn bộ chi tiết của code hay model . . . .

</template>
</Parallel>

