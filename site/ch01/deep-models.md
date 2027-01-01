---
title: "Deep Models"
description: "Mô hình sâu"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Thiết kế giàu tri thức</span><span class=\"nav-en\">Knowledge-Rich Design</span></span>"
  link: "/ch01/knowledge-rich-design"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 2: Giao tiếp và việc sử dụng ngôn ngữ</span><span class=\"nav-en\">Chapter 2: Communication and the Use of Language</span></span>"
  link: "/ch02/chapter-intro"
---

<BiHeading anchor="deep-models" en="Deep Models" vi="Mô hình sâu (deep model)" />

<Parallel>
<template #en>

Useful models seldom lie on the surface. As we come to understand the domain and the needs of the application, we usually discard superficial model elements that seemed important in the beginning, or we shift their perspective. Subtle abstractions emerge that would not have occurred to us at the outset but that pierce to the heart of the matter.

</template>
<template #vi>

Model hữu dụng hiếm khi nằm ngay mặt nổi. Khi dần hiểu domain và nhu cầu của application, chúng ta thường bỏ những phần tử model hời hợt tưởng là quan trọng lúc đầu, hoặc đổi góc nhìn của chúng. Những phép trừu tượng tinh tế lần lượt lộ diện — thứ lẽ đầu hẳn không ai nghĩ tới — nhưng lại đâm thẳng vào trái tim vấn đề.

</template>
</Parallel>

<Parallel>
<template #en>

The preceding example is loosely based on one of the projects that I'll be drawing on for several examples throughout the book: a container shipping system. The examples in this book will be kept accessible to non-shipping experts. But on a real project, where continuous learning prepares the team members, models of utility and clarity often call for sophistication both in the domain and in modeling technique.

</template>
<template #vi>

Ví dụ vừa rồi phỏng theo một trong những dự án mà tôi sẽ mượn cho nhiều ví dụ xuyên suốt cuốn sách: một hệ thống vận tải container. Các ví dụ trong sách sẽ giữ ở mức người không rành vận tải vẫn đọc được. Nhưng trong một dự án thật, nơi học tập liên tục tiền xử lý cho các thành viên, những model vừa hữu dụng vừa sáng rõ thường đòi sự tinh luyện cả về domain lẫn kỹ thuật mô hình hóa.

</template>
</Parallel>

<Parallel>
<template #en>

On that project, because a shipment begins with the act of booking cargo, we developed a model that allowed us to describe the cargo, its itinerary, and so on. This was all necessary and useful, yet the domain experts felt dissatisfied. There was a way they looked at their business that we were missing.

</template>
<template #vi>

Trong dự án ấy, vì một lô hàng khởi đầu bằng hành động đặt chỗ hàng hóa, chúng tôi phát triển một model cho phép mô tả lô hàng, hành trình (itinerary) của nó, v.v… Tất cả đều cần thiết và hữu dụng, nhưng các chuyên gia domain vẫn thấy chưa thỏa. Có một lối họ nhìn nghiệp vụ của mình mà chúng tôi còn bỏ sót.

</template>
</Parallel>

<Parallel>
<template #en>

Eventually, after months of knowledge crunching, we realized that the handling of cargo, the physical loading and unloading, the movements from place to place, was largely carried out by subcontractors or by operational people in the company. In the view of our shipping experts, there was a series of transfers of responsibility between parties. A process governed that transfer of legal and practical responsibility, from the shipper to some local carrier, from one carrier to another, and finally to the consignee. Often, the cargo would sit in a warehouse while important steps were being taken. At other times, the cargo would move through complex physical steps that were not relevant to the shipping company's business decisions. Rather than the logistics of the itinerary, what came to the fore were legal documents such as the bill of lading, and processes leading to the release of payments.

</template>
<template #vi>

Cuối cùng, sau nhiều tháng chắt lọc tri thức, chúng tôi nhận ra việc xử lý hàng hóa — nạp và dỡ vật lý, các dịch chuyển nơi này tới nơi kia — phần lớn do thầu phụ hoặc bộ phận vận hành trong công ty đảm nhận. Trong con mắt các chuyên gia vận tải của chúng tôi, tồn tại một chuỗi chuyển giao trách nhiệm giữa các bên. Một quy trình điều phối sự chuyển giao trách nhiệm pháp lý lẫn thực tế ấy: từ người gửi hàng tới một nhà vận tải nội địa, từ nhà vận tải này sang nhà vận tải khác, và cuối cùng tới người nhận hàng. Thường lô hàng nằm trong kho trong lúc các bước quan trọng vẫn diễn ra. Có lúc, lô hàng lại đi qua những bước vật lý phức tạp không liên quan tới quyết định kinh doanh của hãng vận tải. Điều trồi lên hàng đầu không phải hậu cần của itinerary, mà là các văn bản pháp lý như vận đơn (bill of lading), cùng các quy trình dẫn tới việc giải phóng thanh toán.

</template>
</Parallel>

<Parallel>
<template #en>

This deeper view of the shipping business did not lead to the removal of the Itinerary object, but the model changed profoundly. Our view of shipping changed from moving containers from place to place, to transferring responsibility for cargo from entity to entity. Features for handling these transfers of responsibility were no longer awkwardly attached to loading operations, but were supported by a model that came out of an understanding of the significant relationship between those operations and those responsibilities.

</template>
<template #vi>

Góc nhìn sâu hơn về nghiệp vụ vận tải ấy không dẫn tới việc loại bỏ đối tượng Itinerary, nhưng model đã đổi khác một cách sâu sắc. Cái nhìn của chúng tôi về vận tải chuyển từ dịch chuyển container nơi này qua nơi kia, sang chuyển giao trách nhiệm đối với hàng hóa từ bên này sang bên kia. Các tính năng xử lý những lần chuyển giao trách nhiệm ấy không còn được gắn bừa bãi vào các thao tác nạp hàng, mà được nâng đỡ bởi một model sinh ra từ sự hiểu về mối quan hệ hệ trọng giữa các thao tác ấy và các trách nhiệm ấy.

</template>
</Parallel>

<Parallel>
<template #en>

Knowledge crunching is an exploration, and you can't know where you will end up.

</template>
<template #vi>

Chắt lọc tri thức là một cuộc thăm dò, và bạn không thể biết mình sẽ dừng lại ở đâu.

</template>
</Parallel>
