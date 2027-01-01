---
title: "Introducing the Cargo Shipping System"
description: "Giới thiệu hệ thống vận tải container"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 7: Sử dụng ngôn ngữ miền: một ví dụ mở rộng</span><span class=\"nav-en\">Chapter 7: Using the Language: An Extended Example</span></span>"
  link: "/ch07/chapter-intro"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Cô lập tầng miền: giới thiệu các application</span><span class=\"nav-en\">Isolating the Domain: Introducing the Applications</span></span>"
  link: "/ch07/isolating-the-domain-introducing-the-applications"
---

<BiHeading anchor="introducing-the-cargo-shipping-system" en="Introducing the Cargo Shipping System" vi="Giới thiệu hệ thống vận tải container" />

<Parallel>
<template #en>

We're developing new software for a cargo shipping company. The initial requirements are three basic functions.

</template>
<template #vi>

Chúng ta đang phát triển phần mềm mới cho một công ty vận tải hàng hóa. Các yêu cầu ban đầu gồm ba chức năng cơ bản.

</template>
</Parallel>

<Parallel>
<template #en>

1. Track key handling of customer cargo
2. Book cargo in advance
3. Send invoices to customers automatically when the cargo reaches some point in its handling

</template>
<template #vi>

1. Theo dõi các khâu xử lý quan trọng của hàng hóa khách hàng
2. Đặt chỗ hàng hóa trước
3. Tự động gửi hóa đơn cho khách hàng khi hàng hóa đến một điểm nào đó trong quá trình xử lý

</template>
</Parallel>

<Parallel>
<template #en>

In a real project, it would take some time and iteration to get to the clarity of this model. Part III of this book will go into the discovery process in depth. But here we'll start with a model that has the needed concepts in a reasonable form, and we'll focus on fine-tuning the details to support design.

</template>
<template #vi>

Trong một dự án thực tế, cần có thời gian và nhiều vòng lặp để đạt được sự rõ ràng của model này. Phần III của cuốn sách sẽ đi sâu vào quy trình khám phá đó. Nhưng ở đây chúng ta bắt đầu với một model đã có các khái niệm cần thiết ở dạng hợp lý, và tập trung vào việc tinh chỉnh các chi tiết để hỗ trợ thiết kế.

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="7.1">Figure 7.1</FigRef> A class diagram representing a model of the shipping domain

</template>
<template #vi>

<FigRef figs="7.1">Hình 7.1</FigRef> Sơ đồ lớp biểu diễn một model của domain vận tải

</template>
</Parallel>

<figure id="fig-7-1" data-figs="7.1">
  <img src="/figs/ch07/fig-7-1.png" alt="Fig. 7.1" />
  <figcaption><strong>Fig. 7.1</strong> A class diagram representing a model of the shipping domain<br><strong>Hình 7.1</strong> Sơ đồ lớp biểu diễn một model của domain vận tải</figcaption>
</figure>

<Parallel>
<template #en>

This model organizes domain knowledge and provides a language for the team. We can make statements like this:

</template>
<template #vi>

Model này tổ chức tri thức domain và cung cấp một ngôn ngữ cho cả nhóm. Chúng ta có thể đưa ra các phát biểu như sau:

</template>
</Parallel>

<Parallel>
<template #en>

- "Multiple Customers are involved with a Cargo, each playing a different role."

</template>
<template #vi>

- "Nhiều Customer tham gia vào một Cargo, mỗi người đóng một vai trò khác nhau."

</template>
</Parallel>

<Parallel>
<template #en>

"The Cargo delivery goal is specified."

</template>
<template #vi>

"Mục tiêu giao hàng của Cargo được xác định rõ ràng."

</template>
</Parallel>

<Parallel>
<template #en>

- "A series of Carrier Movements satisfying the Specification will fulfill the delivery goal."

</template>
<template #vi>

- "Một chuỗi Carrier Movement thỏa mãn Specification sẽ hoàn thành mục tiêu giao hàng."

</template>
</Parallel>

<Parallel>
<template #en>

Each object in the model has a clear meaning:

</template>
<template #vi>

Mỗi đối tượng trong model có ý nghĩa rõ ràng:

</template>
</Parallel>

<Parallel>
<template #en>

AHandling Event is a discrete action taken with the Cargo, such as loading it onto a ship or clearing it through customs. This class would probably be elaborated into a hierarchy of different kinds of incidents, such as loading, unloading, or being claimed by the receiver.

</template>
<template #vi>

Handling Event là một hành động riêng lẻ được thực hiện với Cargo, chẳng hạn như xếp lên tàu hoặc làm thủ tục hải quan. Lớp này có thể sẽ được mở rộng thành một hệ phân cấp gồm các loại sự kiện khác nhau, như xếp hàng, dỡ hàng, hoặc người nhận đến lấy.

</template>
</Parallel>

<Parallel>
<template #en>

Delivery Specification defines a delivery goal, which at minimum would include a destination and an arrival date, but it can be more complex. This class follows the SPECIFICATION pattern (see Chapter 9).

</template>
<template #vi>

Delivery Specification xác định mục tiêu giao hàng, tối thiểu gồm điểm đến và ngày đến, nhưng có thể phức tạp hơn. Lớp này tuân theo pattern SPECIFICATION (xem Chương 9).

</template>
</Parallel>

<Parallel>
<template #en>

This responsibility could have been taken on by the Cargo object, but the abstraction of Delivery Specification gives at least three advantages.

</template>
<template #vi>

Trách nhiệm này lẽ ra có thể giao cho đối tượng Cargo, nhưng việc trừu tượng hóa thành Delivery Specification mang lại ít nhất ba ưu điểm.

</template>
</Parallel>

<Parallel>
<template #en>

1. Without Delivery Specification, the Cargo object would be responsible for the detailed meaning of all those attributes and associations for specifying the delivery goal. This would clutter up Cargo and make it harder to understand or change.
2. This abstraction makes it easy and safe to suppress detail when explaining the model as a whole. For example, there could be other criteria encapsulated in the Delivery Specification, but a diagram at this level of detail would not have to expose it. The diagram is telling the reader that there is a SPECIFICATION of delivery, and the details of that are not important to think about (and, in fact, could be easily changed later).
3. This model is more expressive. Adding Delivery Specification says explicitly that the exact means of delivery of the Cargo is undetermined, but that it must accomplish the goal set out in the Delivery Specification.

</template>
<template #vi>

1. Nếu không có Delivery Specification, đối tượng Cargo sẽ phải chịu trách nhiệm cho ý nghĩa chi tiết của tất cả các thuộc tính và liên kết dùng để xác định mục tiêu giao hàng. Điều này sẽ làm Cargo trở nên lộn xộn và khó hiểu hoặc khó thay đổi hơn.
2. Sự trừu tượng hóa này giúp dễ dàng và an toàn hơn khi bỏ qua chi tiết lúc giải thích toàn bộ model. Ví dụ, có thể có các tiêu chí khác được đóng gói trong Delivery Specification, nhưng một sơ đồ ở mức độ chi tiết này không cần phải phơi bày chúng. Sơ đồ cho người đọc biết rằng có một SPECIFICATION cho việc giao hàng, và các chi tiết của nó không cần suy nghĩ đến ngay (và trên thực tế, có thể dễ dàng thay đổi sau này).
3. Model này có tính biểu đạt cao hơn. Việc thêm Delivery Specification nói rõ rằng phương tiện giao hàng cụ thể của Cargo chưa được xác định, nhưng nó phải đạt được mục tiêu đề ra trong Delivery Specification.

</template>
</Parallel>

<Parallel>
<template #en>

A role distinguishes the different parts played by Customers in a shipment. One is the "shipper," one the "receiver," one the "payer," and so on. Because only one Customer can play a given role for a particular Cargo, the association becomes a qualified many-to-one instead of many-to-many. Role might be implemented as simply a string, or it could be a class if other behavior is needed.

</template>
<template #vi>

Role phân biệt các phần khác nhau mà Customer đóng trong một lô hàng. Một người là "shipper" (người gửi), một người là "receiver" (người nhận), một người là "payer" (người trả), và cứ như vậy. Vì chỉ một Customer có thể đóng một vai nhất định cho một Cargo cụ thể, quan hệ kết hợp trở thành nhiều-một có điều kiện thay vì nhiều-nhiều. Role có thể được cài đặt đơn giản là một chuỗi, hoặc là một lớp nếu cần hành vi bổ sung.

</template>
</Parallel>

<Parallel>
<template #en>

Carrier Movement represents one particular trip by a particular Carrier (such as a truck or a ship) from one Location to another. Cargoes can ride from place to place by being loaded onto Carriers for the duration of one or more Carrier Movements.

</template>
<template #vi>

Carrier Movement biểu diễn một chuyến đi cụ thể của một Carrier cụ thể (chẳng hạn xe tải hoặc tàu biển) từ một Location đến một Location khác. Cargo có thể di chuyển từ nơi này sang nơi khác bằng cách được xếp lên Carrier trong suốt một hoặc nhiều Carrier Movement.

</template>
</Parallel>

<Parallel>
<template #en>

Delivery History reflects what has actually happened to a Cargo, as opposed to the Delivery Specification, which describes goals. A Delivery History object can compute the current Location of the Cargo by analyzing the last load or unload and the destination of the corresponding Carrier Movement. A successful delivery would end with a Delivery History that satisfied the goals of the Delivery Specification.

</template>
<template #vi>

Delivery History phản ánh những gì đã thực sự xảy ra với một Cargo, trái ngược với Delivery Specification mô tả mục tiêu. Một đối tượng Delivery History có thể tính toán vị trí hiện tại của Cargo bằng cách phân tích lần xếp hoặc dỡ hàng cuối cùng và điểm đến của Carrier Movement tương ứng. Một lần giao hàng thành công sẽ kết thúc với Delivery History thỏa mãn các mục tiêu của Delivery Specification.

</template>
</Parallel>

<Parallel>
<template #en>

All the concepts needed to work through the requirements just described are present in this model, assuming appropriate mechanisms to persist the objects, find the relevant objects, and so on. Such implementation issues are not dealt with in the model, but they must be in the design.

</template>
<template #vi>

Tất cả các khái niệm cần thiết để giải quyết các yêu cầu vừa mô tả đều có trong model này, giả sử có các cơ chế phù hợp để lưu trữ đối tượng, tìm các đối tượng liên quan, v.v. Những vấn đề cài đặt như vậy không được xử lý trong model, nhưng phải được xử lý trong thiết kế.

</template>
</Parallel>

<Parallel>
<template #en>

In order to frame up a solid implementation, this model still needs some clarification and tightening.

</template>
<template #vi>

Để xây dựng một cài đặt vững chắc, model này vẫn cần được làm rõ và siết chặt thêm.

</template>
</Parallel>

<Parallel>
<template #en>

Remember, ordinarily, model refinement, design, and implementation should go hand-in-hand in an iterative development process. But in this chapter, for clarity of explanation, we are starting with a relatively mature model, and changes will be motivated strictly by the need to connect that model with a practical implementation, employing the building block patterns.

</template>
<template #vi>

Hãy nhớ rằng thông thường, việc tinh chỉnh model, thiết kế và cài đặt nên đi song song trong một quy trình phát triển lặp. Nhưng trong chương này, để giải thích rõ ràng hơn, chúng ta bắt đầu với một model tương đối chín muồi, và các thay đổi sẽ được thúc đẩy hoàn toàn bởi nhu cầu kết nối model đó với một cài đặt thực tế, sử dụng các pattern khối xây dựng.

</template>
</Parallel>

<Parallel>
<template #en>

Ordinarily, as the model is being refined to support the design better, it should also be refined to reflect new insight into the domain. But in this chapter, for clarity of explanation, changes will be strictly motivated by the need to connect with a practical implementation, employing the building block patterns.

</template>
<template #vi>

Thông thường, khi model được tinh chỉnh để hỗ trợ thiết kế tốt hơn, nó cũng nên được tinh chỉnh để phản ánh những hiểu biết mới về domain. Nhưng trong chương này, để giải thích rõ ràng hơn, các thay đổi sẽ hoàn toàn được thúc đẩy bởi nhu cầu kết nối với một cài đặt thực tế, sử dụng các pattern khối xây dựng.

</template>
</Parallel>
