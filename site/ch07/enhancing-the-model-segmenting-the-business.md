---
title: "Enhancing the Model: Segmenting the Business"
description: "Làm sâu mô hình: phân khúc nghiệp vụ"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Kết nối hai hệ thống</span><span class=\"nav-en\">Connecting the Two Systems</span></span>"
  link: "/ch07/connecting-the-two-systems"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Tinh chỉnh hiệu năng</span><span class=\"nav-en\">Performance Tuning</span></span>"
  link: "/ch07/performance-tuning"
---

<BiHeading anchor="enhancing-the-model-segmenting-the-business" en="Enhancing the Model: Segmenting the Business" vi="Làm sâu mô hình: phân khúc nghiệp vụ" />

<Parallel>
<template #en>

Now that we have outlined the interaction of the two systems, what kind of interface are we going to supply that can answer the question "How much of this type of Cargo may be booked?" The tricky issue is to define what the "type" of a Cargo is, because our domain model does not categorize Cargoes yet. In the Sales Management System, Cargo types are just a set of category keywords, and we could conform our types to that list. We could pass in a collection of strings as an argument. But we would be passing up another opportunity: this time, to reabstract the domain of the other system. We need to enrich our domain model to accommodate the knowledge that there are categories of cargo. We should brainstorm with a domain expert to work out the new concept.

</template>
<template #vi>

Sau khi phác thảo tương tác giữa hai hệ thống, chúng ta sẽ cung cấp loại giao diện gì có thể trả lời câu hỏi "Có thể đặt bao nhiêu Cargo loại này?" Vấn đề phức tạp là định nghĩa "loại" của Cargo là gì, vì domain model của chúng ta chưa phân loại Cargo. Trong Sales Management System, các loại Cargo chỉ là một tập hợp các từ khóa danh mục, và chúng ta có thể tuân theo danh sách đó. Chúng ta có thể truyền vào một collection chuỗi làm tham số. Nhưng chúng ta sẽ bỏ lỡ một cơ hội khác: lần này là tái trừu tượng hóa domain của hệ thống kia. Chúng ta cần làm phong phú thêm domain model để chứa đựng tri thức rằng có các danh mục hàng hóa. Chúng ta nên brainstorm với chuyên gia domain để xác định khái niệm mới.

</template>
</Parallel>

<Parallel>
<template #en>

Sometimes (as will be discussed in Chapter 11) an analysis pattern can give us an idea for a modeling solution. The book Analysis Patterns (Fowler 1996) describes a pattern that addresses this kind of problem: the ENTERPRISE SEGMENT. An ENTERPRISE SEGMENT is a set of dimensions that define a way of breaking down a business. These dimensions could include all those mentioned already for the shipping business, as well as time dimensions, such as month to date. Using this concept in our model of allocation makes the model more expressive and simplifies the interfaces. A class called "Enterprise Segment" will appear in our domain model and design as an additional VALUE OBJECT, which will have to be derived for each Cargo.

</template>
<template #vi>

Đôi khi (như sẽ được thảo luận trong Chương 11) một analysis pattern có thể gợi ý cho chúng ta giải pháp mô hình hóa. Cuốn sách Analysis Patterns (Fowler 1996) mô tả một pattern giải quyết loại vấn đề này: ENTERPRISE SEGMENT. ENTERPRISE SEGMENT là một tập hợp các chiều xác định cách phân tích một nghiệp vụ. Các chiều này có thể bao gồm tất cả những chiều đã đề cập cho nghiệp vụ vận tải, cũng như các chiều thời gian như từ đầu tháng đến nay. Sử dụng khái niệm này trong model phân bổ của chúng ta làm cho model biểu đạt hơn và đơn giản hóa các giao diện. Một lớp tên "Enterprise Segment" sẽ xuất hiện trong domain model và thiết kế của chúng ta như một value object (VALUE OBJECT) bổ sung, và sẽ phải được dẫn xuất cho mỗi Cargo.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch07/misc-028.png" alt="illustration" />

<Parallel>
<template #en>

The Allocation Checker will translate between Enterprise Segments and the category names of the external system. The Cargo Repository must also provide a query based on the Enterprise Segment. In both cases, collaboration with the Enterprise Segment object can be used to perform the operations without breaching the Segment's encapsulation and complicating their own implementations. (Notice that the Cargo Repository is answering a query with a count, rather than a collection of instances.)

</template>
<template #vi>

Allocation Checker sẽ dịch thuật giữa các Enterprise Segment và tên danh mục của hệ thống ngoài. Cargo Repository cũng phải cung cấp một truy vấn dựa trên Enterprise Segment. Trong cả hai trường hợp, cộng tác với đối tượng Enterprise Segment có thể được dùng để thực hiện các thao tác mà không vi phạm đóng gói của Segment và làm phức tạp cài đặt riêng của chúng. (Lưu ý rằng Cargo Repository đang trả lời truy vấn bằng một số đếm, chứ không phải một collection các instance.)

</template>
</Parallel>

<Parallel>
<template #en>

There are still a few problems with this design.

</template>
<template #vi>

Vẫn còn một vài vấn đề với thiết kế này.

</template>
</Parallel>

<Parallel>
<template #en>

1. We have given the Booking Application the job of applying this rule: "A Cargo is accepted if the space allocated for its Enterprise Segment is greater than the quantity already booked plus the size of the new Cargo." Enforcing a business rule is domain responsibility and shouldn't be performed in the application layer.
2. It isn't clear how the Booking Application derives the Enterprise Segment.

</template>
<template #vi>

1. Chúng ta đã giao cho Booking Application nhiệm vụ áp dụng quy tắc này: "Một Cargo được chấp nhận nếu không gian được phân bổ cho Enterprise Segment của nó lớn hơn số lượng đã đặt cộng với kích thước của Cargo mới." Thực thi quy tắc nghiệp vụ là trách nhiệm của domain và không nên được thực hiện trong tầng application.
2. Không rõ Booking Application dẫn xuất Enterprise Segment như thế nào.

</template>
</Parallel>

<Parallel>
<template #en>

Both of these responsibilities seem to belong to the Allocation Checker. Changing its interface can separate these two SERVICES and make the interaction clear and explicit.

</template>
<template #vi>

Cả hai trách nhiệm này có vẻ thuộc về Allocation Checker. Thay đổi giao diện của nó có thể tách hai SERVICE này và làm cho tương tác rõ ràng và tường minh hơn.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch07/misc-029.png" alt="illustration" />

<Parallel>
<template #en>

The only serious constraint imposed by this integration will be that the Sales Management System mustn't use dimensions that the Allocation Checker can't turn into Enterprise Segments. (Without applying the ENTERPRISE SEGMENT pattern, the same constraint would force the sales system to use only dimensions that can be used in a query to the Cargo Repository. This approach is feasible, but the sales system spills into other parts of the domain. In this design, the Cargo Repository need only be designed to handle Enterprise Segment, and changes in the sales system ripple only as far as the Allocation Checker, which was conceived as a FACADE in the first place.)

</template>
<template #vi>

Ràng buộc nghiêm trọng duy nhất mà sự tích hợp này đặt ra là Sales Management System không được dùng các chiều mà Allocation Checker không thể chuyển đổi thành Enterprise Segment. (Nếu không áp dụng pattern ENTERPRISE SEGMENT, ràng buộc tương tự sẽ buộc hệ thống bán hàng chỉ dùng các chiều có thể dùng trong truy vấn đến Cargo Repository. Cách tiếp cận này khả thi, nhưng hệ thống bán hàng sẽ lan sang các phần khác của domain. Trong thiết kế này, Cargo Repository chỉ cần được thiết kế để xử lý Enterprise Segment, và các thay đổi trong hệ thống bán hàng chỉ lan đến Allocation Checker — vốn được hình thành như một FACADE ngay từ đầu.)

</template>
</Parallel>
