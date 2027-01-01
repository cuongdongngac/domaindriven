---
title: "Chapter 8: Breakthrough"
description: "Chương 8: Bước đột phá"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Phần III: Tái cấu trúc hướng tới hiểu biết sâu hơn</span><span class=\"nav-en\">Part III: Refactoring Toward Deeper Insight</span></span>"
  link: "/ch08/part-3-intro"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Một mô hình khá tốt, nhưng…</span><span class=\"nav-en\">A Decent Model, and Yet . . .</span></span>"
  link: "/ch08/a-decent-model-and-yet"
---

<BiHeading :level="1" anchor="ch08-title" en="Chapter 8: Breakthrough" vi="Chương 8: Bước đột phá" />

<Parallel>
<template #en>

Time / Refactorings

</template>
<template #vi>

Thời gian / Các lần tái cấu trúc

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch08/misc-030.png" alt="illustration" />

<Parallel>
<template #en>

The returns from refactoring are not linear. Usually there is a marginal return for a small effort, and the small improvements add up. They fight entropy, and they are the frontline protection against a fossilized legacy. But some of the most important insights come abruptly and send a shock through the project.

</template>
<template #vi>

Lợi nhuận từ tái cấu trúc không tuyến tính. Thông thường có một lợi nhuận biên nhỏ cho một nỗ lực nhỏ, và những cải thiện nhỏ cộng dồn lại. Chúng chống lại entropy, và chúng là lớp bảo vệ tiền tuyến chống lại một hệ thống di sản hóa đá. Nhưng một số hiểu biết quan trọng nhất đến đột ngột và gây chấn động cho cả dự án.

</template>
</Parallel>

<Parallel>
<template #en>

Slowly but surely, the team assimilates knowledge and crunches it into a model. Deep models can emerge gradually through a sequence of small refactorings, an object at a time: a tweaked association here, a shifted responsibility there.

</template>
<template #vi>

Chậm mà chắc, nhóm tiếp thu tri thức và chắt lọc nó thành một model. Các model sâu có thể xuất hiện dần dần thông qua một chuỗi các lần tái cấu trúc nhỏ, từng đối tượng một: điều chỉnh một quan hệ kết hợp ở đây, chuyển dịch một trách nhiệm ở đó.

</template>
</Parallel>

<Parallel>
<template #en>

Often, though, continuous refactoring prepares the way for something less orderly. Each refinement of code and model gives developers a clearer view. This clarity creates the potential for a breakthrough of

</template>
<template #vi>

Nhưng thường thì, việc tái cấu trúc liên tục chuẩn bị con đường cho điều gì đó kém ngăn nắp hơn. Mỗi lần tinh chỉnh code và model mang lại cho lập trình viên cái nhìn rõ ràng hơn. Sự rõ ràng này tạo ra tiềm năng cho một bước đột phá về

</template>
</Parallel>

<Parallel>
<template #en>

**What Is a "Facility"?**

</template>
<template #vi>

**"Facility" là gì?**

</template>
</Parallel>

<Parallel>
<template #en>

A "facility" in this context is not a building. As on most projects, specialized terminology from the domain experts entered our vocabulary and became part of the UBIQUITOUS LANGUAGE. In the domain of commercial banking, a facility is a commitment by a company to lend. Your credit card is a facility that entitles you to borrow on demand up to a prearranged limit at a predetermined interest rate. When you use the card, you create an outstanding loan, and each additional charge is a drawdown against your facility that increases the loan. Finally you pay back the loan principal. You may also pay an annual fee. This is a fee for the privilege of having the card (the facility) and is independent of your loan.

</template>
<template #vi>

"Facility" trong ngữ cảnh này không phải là một tòa nhà. Như ở hầu hết các dự án, thuật ngữ chuyên ngành từ các chuyên gia domain đã đi vào từ điển của chúng ta và trở thành một phần của ngôn ngữ phổ quát (UBIQUITOUS LANGUAGE). Trong lĩnh vực ngân hàng thương mại, một facility là một cam kết của một công ty cho vay. Thẻ tín dụng của bạn là một facility cho phép bạn vay theo nhu cầu đến một hạn mức đã thỏa thuận trước với lãi suất định sẵn. Khi bạn sử dụng thẻ, bạn tạo ra một khoản vay đang lưu hành, và mỗi lần thanh toán thêm là một lần rút vốn (drawdown) từ facility của bạn làm tăng khoản vay. Cuối cùng bạn trả lại gốc vay. Bạn cũng có thể phải trả phí thường niên. Đây là phí cho đặc quyền có thẻ (facility) và độc lập với khoản vay của bạn.

</template>
</Parallel>

<Parallel>
<template #en>

insights. A rush of change leads to a model that corresponds on a deeper level to the realities and priorities of the users. Versatility and explanatory power suddenly increase even as complexity evaporates.

</template>
<template #vi>

hiểu biết. Một làn sóng thay đổi dẫn đến một model tương ứng ở mức độ sâu hơn với thực tế và ưu tiên của người dùng. Tính linh hoạt và sức mạnh giải thích đột ngột tăng lên trong khi sự phức tạp tan biến.

</template>
</Parallel>

<Parallel>
<template #en>

This sort of breakthrough is not a technique; it is an event. The challenge lies in recognizing what is happening and deciding how to deal with it. To convey what this experience feels like, I'll tell a true story of a project I worked on some years ago, and how we arrived at a very valuable deep model.

</template>
<template #vi>

Loại bước đột phá này không phải là một kỹ thuật; đó là một sự kiện. Thách thức nằm ở việc nhận ra điều gì đang xảy ra và quyết định cách đối phó với nó. Để truyền đạt cảm giác của trải nghiệm này, tôi sẽ kể câu chuyện có thật của một dự án tôi đã tham gia vài năm trước, và chúng tôi đã đến được một model sâu rất có giá trị như thế nào.

</template>
</Parallel>

<BiHeading anchor="chapter-8-breakthrough-s1" en="Story of a Breakthrough" vi="Story of a Breakthrough" />

<Parallel>
<template #en>

After a long New York winter of refactoring, we had arrived at a model that captured some of the key knowledge of the domain and a design that did some real work for the application. We were developing a core part of a large application for managing syndicated loans in an investment bank.

</template>
<template #vi>

Sau một mùa đông dài ở New York với những lần tái cấu trúc, chúng tôi đã đến được một model nắm bắt được một số tri thức chính của domain và một thiết kế thực sự phục vụ được cho ứng dụng. Chúng tôi đang phát triển một phần cốt lõi của một ứng dụng lớn để quản lý các khoản vay hợp vốn (syndicated loan) trong một ngân hàng đầu tư.

</template>
</Parallel>

<Parallel>
<template #en>

When Intel wants to build a billion-dollar factory, they need a loan that is too big for any single lending company to take on, so the lenders form a syndicate that pools its resources to support a facility (see sidebar). An investment bank usually acts as syndicate leader, coordinating transactions and other services. Our project was to build software to track and support this whole process.

</template>
<template #vi>

Khi Intel muốn xây dựng một nhà máy trị giá hàng tỷ đô la, họ cần một khoản vay quá lớn so với khả năng của bất kỳ công ty cho vay đơn lẻ nào, vì vậy các bên cho vay tạo thành một tập đoàn (syndicate) gộp nguồn lực của mình để hỗ trợ một facility (xem hộp chú thích). Ngân hàng đầu tư thường đóng vai trò dẫn đầu tập đoàn, điều phối các giao dịch và các dịch vụ khác. Dự án của chúng tôi là xây dựng phần mềm để theo dõi và hỗ trợ toàn bộ quy trình này.

</template>
</Parallel>
