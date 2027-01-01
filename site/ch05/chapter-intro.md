---
title: "Chapter 5: A Model Expressed in Software"
description: "Chương 5: Diễn đạt mô hình bằng phần mềm"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Các dạng cô lập khác</span><span class=\"nav-en\">Other Kinds of Isolation</span></span>"
  link: "/ch04/other-kinds-of-isolation"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Quan hệ kết hợp (associations)</span><span class=\"nav-en\">Associations</span></span>"
  link: "/ch05/associations"
---

<BiHeading :level="1" anchor="ch05-title" en="Chapter 5: A Model Expressed in Software" vi="Chương 5: Diễn đạt mô hình bằng phần mềm" />

<Parallel>
<template #en>

To compromise in implementation without losing the punch of a MODEL-DRIVEN DESIGN requires a reframing of the basics. Connecting model and implementation has to be done at the detail level. This chapter focuses on those individual model elements, getting them in shape to support the activities in later chapters.

</template>
<template #vi>

Để chấp nhận những đánh đổi trong phần cài đặt mà không mất đi sức mạnh của thiết kế hướng mô hình (model-driven design) đòi hỏi phải nhìn lại những nền tảng cơ bản. Việc kết nối model với cài đặt phải được thực hiện ở mức chi tiết. Chương này tập trung vào từng phần tử riêng lẻ của model, giúp chúng sẵn sàng để hỗ trợ các hoạt động ở các chương sau.

</template>
</Parallel>

<Parallel>
<template #en>

This discussion will start with the issues of designing and streamlining associations. Associations between objects are simple to conceive and to draw, but implementing them is a potential quagmire. Associations illustrate how crucial detailed implementation decisions are to the viability of a MODEL-DRIVEN DESIGN.

</template>
<template #vi>

Cuộc thảo luận sẽ bắt đầu từ các vấn đề về thiết kế và tinh giản các quan hệ kết hợp (associations). Các quan hệ giữa các đối tượng thì dễ hình dung và vẽ ra, nhưng việc cài đặt chúng lại có thể là một cái bẫy. Associations minh họa rõ mức độ quan trọng của các quyết định cài đặt chi tiết đối với tính khả thi của thiết kế hướng mô hình.

</template>
</Parallel>

<Parallel>
<template #en>

Turning to the objects themselves, but continuing to scrutinize the relationship between detailed model choices and implementation concerns, we'll focus on making distinctions among the three patterns of model elements that express the model: ENTITIES, VALUE OBJECTS, and SERVICES.

</template>
<template #vi>

Chuyển sang bản thân các đối tượng, nhưng vẫn tiếp tục soi xét mối quan hệ giữa các lựa chọn model chi tiết và các mối quan tâm cài đặt, chúng ta sẽ tập trung vào việc phân biệt ba pattern của phần tử model biểu đạt model: ENTITY, VALUE OBJECT và SERVICE.

</template>
</Parallel>

<Parallel>
<template #en>

Defining objects that capture concepts of the domain seems very intuitive on the surface, but serious challenges are lurking in the shades of meaning. Certain distinctions have emerged that clarify the meaning of model elements and tie into a body of design practices for carving out specific kinds of objects.

</template>
<template #vi>

Việc định nghĩa các đối tượng nắm bắt các khái niệm của domain có vẻ rất trực quan trên bề mặt, nhưng những thách thức nghiêm túc đang ẩn náu trong các sắc thái ý nghĩa. Một số phân biệt đã nổi lên giúp làm rõ ý nghĩa của các phần tử model và gắn liền với một tập hợp các thực hành thiết kế để tạo ra các loại đối tượng cụ thể.

</template>
</Parallel>

<Parallel>
<template #en>

Does an object represent something with continuity and identity-something that is tracked through different states or even across different implementations? Or is it an attribute that describes the state of something else? This is the basic distinction between an ENTITY and a VALUE OBJECT. Defining objects that clearly follow one pattern or the other makes the objects less ambiguous and lays out the path toward specific choices for robust design.

</template>
<template #vi>

Liệu một đối tượng có biểu diễn thứ gì đó có tính liên tục và danh tính — thứ được theo dõi qua các trạng thái khác nhau hoặc thậm chí qua các cài đặt khác nhau? Hay nó chỉ là một thuộc tính mô tả trạng thái của thứ gì khác? Đây là phân biệt cơ bản giữa ENTITY và VALUE OBJECT. Định nghĩa các đối tượng rõ ràng theo một trong hai pattern này làm cho chúng bớt mơ hồ hơn và vạch ra con đường dẫn đến các lựa chọn cụ thể cho thiết kế vững chắc.

</template>
</Parallel>

<Parallel>
<template #en>

Then there are those aspects of the domain that are more clearly expressed as actions or operations, rather than as objects. Although it is a slight departure from object-oriented modeling tradition, it is often best to express these as SERVICES, rather than forcing responsibility for an operation onto some ENTITY or VALUE OBJECT. A SERVICE is something that is done for a client on request. In the technical layers of the software, there are many SERVICES. They emerge in the domain also, when some activity is modeled that corresponds to something the software must do, but does not correspond with state.

</template>
<template #vi>

Rồi lại có những khía cạnh của domain được biểu đạt rõ ràng hơn dưới dạng hành động hay thao tác, thay vì dưới dạng đối tượng. Dù đây là sự lệch chút so với truyền thống mô hình hóa hướng đối tượng, nhưng thường tốt hơn là biểu đạt những thứ đó dưới dạng SERVICE, thay vì ép buộc trách nhiệm về một thao tác lên một ENTITY hay VALUE OBJECT nào đó. SERVICE là thứ được thực hiện cho một client theo yêu cầu. Trong các tầng kỹ thuật của phần mềm, có nhiều SERVICE. Chúng cũng xuất hiện trong domain, khi một hoạt động nào đó được mô hình hóa tương ứng với thứ gì đó mà phần mềm phải làm, nhưng không tương ứng với trạng thái.

</template>
</Parallel>

<Parallel>
<template #en>

There are inevitable situations in which the purity of the object model must be compromised, such as for storage in a relational database. This chapter will lay out some guidelines for staying on course when you are forced to deal with these messy realities.

</template>
<template #vi>

Có những tình huống tất yếu mà tính thuần khiết của object model phải được đánh đổi, chẳng hạn như khi lưu trữ vào cơ sở dữ liệu quan hệ. Chương này sẽ đặt ra một số hướng dẫn để duy trì hướng đi đúng khi bạn buộc phải đối phó với những thực tế lộn xộn này.

</template>
</Parallel>

<Parallel>
<template #en>

Finally, a discussion of MODULES will drive home the point that every design decision should be motivated by some insight into the domain. The ideas of high cohesion and low coupling, often thought of as technical metrics, can be applied to the concepts themselves. In a MODEL-DRIVEN DESIGN, MODULES are part of the model, and they should reflect concepts in the domain.

</template>
<template #vi>

Cuối cùng, một cuộc thảo luận về MODULE sẽ nhấn mạnh điểm rằng mọi quyết định thiết kế đều nên được thúc đẩy bởi một hiểu biết nào đó về domain. Các ý tưởng về tính gắn kết cao và kết hợp lỏng, thường được coi là các chỉ số kỹ thuật, có thể được áp dụng vào chính các khái niệm. Trong thiết kế hướng mô hình, MODULE là một phần của model, và chúng nên phản ánh các khái niệm trong domain.

</template>
</Parallel>

<Parallel>
<template #en>

This chapter brings together all of these building blocks, which embody the model in software. These ideas are conventional, and the modeling and design biases that follow from them have been written about before. But framing them in this context will help developers create detailed components that will serve the priorities of domaindriven design when tackling the larger model and design issues. Also, a sense of the basic principles will help developers stay on course through the inevitable compromises.

</template>
<template #vi>

Chương này tập hợp tất cả những khối xây dựng này, những thứ thể hiện model trong phần mềm. Những ý tưởng này là quy ước, và các xu hướng mô hình hóa và thiết kế bắt nguồn từ chúng đã được viết về trước đây. Nhưng đặt chúng trong bối cảnh này sẽ giúp các lập trình viên tạo ra các thành phần chi tiết phục vụ các ưu tiên của domain-driven design khi giải quyết các vấn đề model và thiết kế lớn hơn. Ngoài ra, hiểu được các nguyên tắc cơ bản sẽ giúp lập trình viên duy trì hướng đi đúng qua những đánh đổi tất yếu.

</template>
</Parallel>
