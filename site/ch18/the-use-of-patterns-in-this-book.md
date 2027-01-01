---
title: "The Use of Patterns in This Book"
description: "Cách sử dụng pattern trong sách này"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Hướng về phía trước</span><span class=\"nav-en\">Looking Forward</span></span>"
  link: "/ch17/looking-forward"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Bảng thuật ngữ (Glossary)</span><span class=\"nav-en\">Glossary</span></span>"
  link: "/ch18/glossary"
---

<BiHeading anchor="the-use-of-patterns-in-this-book" en="The Use of Patterns in This Book" vi="Cách sử dụng pattern trong sách này" />

<Parallel>
<template #en>

My first "nice car," which I was given shortly after college, was an eight-year-old Peugeot. Sometimes called the "French Mercedes," this car was well crafted, was a pleasure to drive, and had been very reliable. But by the time I got it, it was reaching the age when things start to go wrong and more maintenance is required.

</template>
<template #vi>

Chiếc "xe đẹp" đầu tiên của tôi, được tặng ngay sau khi tốt nghiệp đại học, là một chiếc Peugeot tám năm tuổi. Đôi khi được gọi là "Mercedes của Pháp", chiếc xe này được chế tạo tinh xảo, lái sướng tay, và từng rất đáng tin. Nhưng vào tay tôi, nó đã đến tuổi mọi thứ bắt đầu hỏng và cần bảo dưỡng nhiều hơn.

</template>
</Parallel>

<Parallel>
<template #en>

Peugeot is an old company, and it has followed its own evolutionary path over many decades. It has its own mechanical terminology, and its designs are idiosyncratic; even the breakdown of functions into parts is sometimes nonstandard. The result is a car that only Peugeot specialists can work on, a potential problem for someone on a grad student income.

</template>
<template #vi>

Peugeot là một công ty lâu đời, tự đi theo con đường tiến hóa riêng suốt nhiều thập kỷ. Nó có thuật ngữ cơ khí riêng, và các thiết kế của nó đầy cá tính; thậm chí cách phân rã chức năng thành linh kiện đôi khi cũng phi chuẩn. Kết quả là một chiếc xe chỉ thợ chuyên Peugeot mới dám sửa — một vấn đề tiềm năng với người sống bằng mức thu nhập của nghiên cứu sinh.

</template>
</Parallel>

<Parallel>
<template #en>

On one typical occasion, I took the car to a local mechanic to investigate a fluid leak. He examined the undercarriage and told me that oil was "leaking from a little box about two-thirds of the way back that seems to have something to do with distributing braking power between front and rear." He then refused to touch the car and advised me to go to the dealership, fifty miles away. Anyone can work on a Ford or a Honda; that's why those cars are more convenient and less expensive to own, even though they are equally mechanically complex.

</template>
<template #vi>

Trong một lần khá điển hình, tôi đưa xe đến một thợ máy địa phương để truy cái rò rỉ chất lỏng. Anh ta kiểm tra gầm xe rồi bảo tôi rằng dầu đang "rò từ một cái hộp nhỏ chừng hai phần ba chiều dài xe phía sau, hình như có liên quan tới việc phân bổ lực phanh giữa trước và sau." Sau đó anh ta nhất định không đụng vào xe và khuyên tôi ra đại lý, cách năm mươi dặm. Ai cũng sửa được Ford hay Honda; đó là lý do những xe ấy tiện và rẻ hơn khi sở hữu, dù chúng phức tạp về cơ khí không kém.

</template>
</Parallel>

<Parallel>
<template #en>

I did love that car, but I will never own a quirky car again. A day came when a particularly expensive problem was diagnosed, and I had had enough of Peugeots. I took it to a local charity that accepted cars as donations. Then I bought a beat-up old Honda Civic for about what the repair would have cost.

</template>
<template #vi>

Tôi từng yêu chiếc xe đó, nhưng sẽ không bao giờ nữa sở hữu một chiếc xe lập dị. Rồi đến một ngày một trục trặc đặc biệt tốn tiền được chẩn đoán, và tôi đã đủ no Peugeot. Tôi đem xe tặng một tổ chức từ thiện nhận xe quyên góp. Sau đó tôi mua một chiếc Honda Civic cũ sờn với giá chừng bằng đúng khoản tiền lẽ ra phải bỏ ra để sửa.

</template>
</Parallel>

<Parallel>
<template #en>

Standard design elements are lacking for domain development, and so every domain model and corresponding implementation is quirky and hard to understand. Moreover, every team has to reinvent the wheel (or the gear, or the windshield wiper). In the world of object-oriented design, everything is an object, a reference, or a message-which, of course, is a useful abstraction. But that does not sufficiently constrain the range of domain design choices and does not support an economical discussion of a domain model.

</template>
<template #vi>

Các phần tử thiết kế chuẩn còn thiếu cho phát triển domain, nên mọi domain model và phần cài đặt tương ứng đều lập dị và khó hiểu. Hơn nữa, đội nào cũng phải phát minh lại bánh xe (hay bánh răng, hay cần gạt nước). Trong thế giới thiết kế hướng đối tượng, mọi thứ là một object, một tham chiếu, hoặc một thông điệp — vốn là một trừu tượng hữu ích. Nhưng điều đó không ràng buộc đủ phạm vi các lựa chọn thiết kế domain, và không nâng đỡ một cuộc bàn luận tiết kiệm về một domain model.

</template>
</Parallel>

<Parallel>
<template #en>

To stop with "Everything is an object" would be like a carpenter or an architect summing up houses by saying "Everything is a room." There would be the big room with high-voltage outlets and a sink, where you might cook. There would be the small room upstairs, where you might sleep. It would take pages to describe an ordinary house. People who build or use houses realize that rooms follow patterns, patterns with special names, such as "kitchen." This language enables economical discussion of house design.

</template>
<template #vi>

Dừng lại ở "Mọi thứ là một object" cũng giống như bác thợ mộc hay kiến trúc sư tóm tắt nhà cửa bằng câu "Mọi thứ là một căn phòng." Sẽ có căn phòng lớn với ổ cắm điện cao áp và một bồn rửa, nơi bạn có thể nấu ăn. Sẽ có căn phòng nhỏ trên lầu, nơi bạn có thể ngủ. Mất cả trang giấy mới mô tả nổi một ngôi nhà tầm thường. Người xây hoặc dùng nhà nhận ra rằng các phòng theo pattern, pattern có tên riêng, như "nhà bếp". Chính ngôn ngữ này cho phép bàn thiết kế nhà một cách tiết kiệm.

</template>
</Parallel>

<Parallel>
<template #en>

Moreover, not all combinations of functions turn out to be practical. Why not a room where you bathe and sleep? Wouldn't that be convenient. But long experience has precipitated into custom, and we separate our "bedrooms" from our "bathrooms." After all, bathing facilities tend to be shared among more people than bedrooms are, and they require maximum privacy, even from the others who share the same bedroom. And bathrooms have specialized and expensive infrastructure requirements. Bathtubs and toilets typically end up in the same room because both require the same infrastructure (water and drainage) and both are used in private.

</template>
<template #vi>

Hơn nữa, không phải mọi tổ hợp chức năng đều thực dụng. Sao không một căn phòng vừa tắm vừa ngủ? Có phải tiện không. Nhưng kinh nghiệm dài đã lắng đọng thành tập quán, và ta tách "phòng ngủ" khỏi "phòng tắm". Rốt cuộc, tiện ích tắm rửa thường được chia sẻ giữa nhiều người hơn phòng ngủ, và chúng đòi sự riêng tư tối đa, kể cả với những người cùng chung căn phòng ngủ ấy. Phòng tắm còn có yêu cầu hạ tầng chuyên dụng và đắt tiền. Bồn tắm và bệt vệ sinh thường kết thúc cùng một phòng vì cả hai cần cùng một hạ tầng (nước cấp và thoát nước) và cả hai đều dùng trong riêng tư.

</template>
</Parallel>

<Parallel>
<template #en>

Another room that has special infrastructure requirements is that room where you might prepare meals, also known as the "kitchen." In contrast to the bathroom, a kitchen has no special privacy requirements. Because of its expense, there is typically only one, even in relatively large houses. This singularity also facilitates our communal food preparation and eating customs.

</template>
<template #vi>

Một căn phòng khác có yêu cầu hạ tầng đặc biệt là căn phòng nơi bạn có thể nấu nướng, còn gọi là "nhà bếp". Trái với phòng tắm, nhà bếp không có yêu cầu riêng tư đặc biệt. Vì tốn kém, thường chỉ có một, ngay cả trong những ngôi nhà khá lớn. Tính duy nhất này còn thuận cho tập quán nấu nướng và ăn uống chung của chúng ta.

</template>
</Parallel>

<Parallel>
<template #en>

When I say that I want a three-bedroom, two-bath house with an open-plan kitchen, I have packed a huge amount of information into a short sentence, and I've avoided a lot of silly mistakes-such as putting a toilet next to the refrigerator.

</template>
<template #vi>

Khi tôi nói tôi muốn một căn nhà ba phòng ngủ, hai phòng tắm với nhà bếp thông tầng, tôi đã nén một khối lượng thông tin khổng lồ vào một câu ngắn, và tránh được cả đống sai lầm ngớ ngẩn — như đặt bệt vệ sinh ngay cạnh tủ lạnh.

</template>
</Parallel>

<Parallel>
<template #en>

In every area of design-houses, cars, rowboats, or software-we build on patterns that have been found to work in the past, improvising within established themes. Sometimes we have to invent something completely new. But by basing standard elements on patterns, we avoid wasting our energy on problems with known solutions so that we can focus on our unusual needs. Also, building from conventional patterns helps us avoid a design so idiosyncratic that it is difficult to communicate.

</template>
<template #vi>

Trong mọi lĩnh vực thiết kế — nhà cửa, ô tô, thuyền chèo, hay phần mềm — ta xây trên những pattern đã được chứng minh chạy được trong quá khứ, ứng biến trong các chủ đề đã định hình. Đôi khi ta buộc phải phát minh điều gì đó hoàn toàn mới. Nhưng bằng cách đặt các phần tử chuẩn trên pattern, ta tránh lãng phí năng lượng vào những vấn đề đã có lời giải, để tập trung vào nhu cầu khác thường của mình. Đồng thời, xây từ các pattern thông thường giúp ta tránh một thiết kế cá tính đến mức khó trao đổi.

</template>
</Parallel>

<Parallel>
<template #en>

Although software domain design is not as mature as other design fields-and in any case may be too diverse to accommodate patterns as specific as those used for car parts or rooms-there is nonetheless a need to move beyond "Everything is an object" to at least the equivalent of distinguishing bolts from springs.

</template>
<template #vi>

Dù thiết kế domain phần mềm chưa trưởng thành bằng các lĩnh vực thiết kế khác — và dù sao cũng có thể quá đa dạng để chứa các pattern cụ thể bằng linh kiện ô tô hay phòng ở — vẫn có nhu cầu vượt qua "Mọi thứ là một object", ít nhất tới mức tương đương việc phân biệt bu-lông với lò xo.

</template>
</Parallel>

<Parallel>
<template #en>

A form for sharing and standardizing design insight was introduced in the 1970s by a group of architects led by Christopher Alexander (Alexander et al. 1977). Their "pattern language" wove together tried-and-true design solutions to common problems (much more subtly than my "kitchen" example, which has probably caused some readers of Alexander to cringe). The intent was that builders and users would communicate in this language, and they would be guided by the patterns to produce beautiful buildings that worked well and felt good to the people who used them.

</template>
<template #vi>

Một hình thức chia sẻ và chuẩn hóa tầm nhìn thiết kế được giới thiệu từ thập niên 1970 bởi một nhóm kiến trúc sư do Christopher Alexander dẫn đầu (Alexander và cộng sự 1977). "Pattern language" của họ dệt lại những giải pháp thiết kế đã được chứng minh cho các vấn đề phổ biến (tinh tế hơn nhiều so với ví dụ "nhà bếp" của tôi, mà có thể khiến vài độc giả của Alexander phải rúm ruột). Ý định là người xây và người dùng sẽ giao tiếp bằng ngôn ngữ này, và được các pattern dẫn đường để tạo ra những tòa nhà đẹp, hoạt động tốt và dễ chịu với người dùng chúng.

</template>
</Parallel>

<Parallel>
<template #en>

Whatever architects might think of the idea, this pattern language has had a big impact on software design. In the 1990s software patterns were applied in many ways with some success, notably in detailed design (Gamma et al. 1995) and technical architectures (Buschmann et al. 1996). More recently, patterns have been used to document basic object-oriented design techniques (Larman 1998) and enterprise architectures (Fowler 2003, Alur et al. 2001). The language of patterns is now a mainstream technique for organizing software design ideas.

</template>
<template #vi>

Dù giới kiến trúc sư nghĩ gì về ý tưởng đó, pattern language này đã ảnh hưởng lớn tới thiết kế phần mềm. Trong thập niên 1990, các software pattern được áp dụng theo nhiều cách với một vài thành công, nổi bật ở thiết kế chi tiết (Gamma và cộng sự 1995) và kiến trúc kỹ thuật (Buschmann và cộng sự 1996). Gần đây hơn, pattern được dùng để ghi chép các kỹ thuật thiết kế hướng đối tượng cơ bản (Larman 1998) và kiến trúc doanh nghiệp (Fowler 2003, Alur và cộng sự 2001). Ngôn ngữ pattern nay là một kỹ thuật dòng chính để tổ chức ý tưởng thiết kế phần mềm.

</template>
</Parallel>

<Parallel>
<template #en>

The pattern names are meant to become terms in the language of the team, and I've used them that way in this book. When a pattern name appears in a discussion, it is FORMATTED IN SMALL CAPS to call it out.

</template>
<template #vi>

Các tên pattern được định để trở thành thuật ngữ trong ngôn ngữ của nhóm, và tôi đã dùng chúng theo cách ấy trong sách này. Khi một tên pattern xuất hiện trong thảo luận, nó được IN HOA CÁC CHỮ ĐẦU để nổi bật.

</template>
</Parallel>

<Parallel>
<template #en>

Here is how I've formatted patterns in this book. There is some variation around this basic plan, as I have favored case-by-case clarity and readability over rigid structure. . . .

</template>
<template #vi>

Dưới đây là cách tôi đã định dạng pattern trong sách này. Có chút biến thiên quanh kế hoạch cơ bản này, vì tôi ưu tiên sự rõ ràng và dễ đọc từng trường hợp hơn là cấu trúc cứng nhắc. . . .

</template>
</Parallel>

<BiHeading anchor="the-use-of-patterns-in-this-book-s1" en="PATTERN NAME" vi="PATTERN NAME" />

<Parallel>
<template #en>

**[Illustration of concept. Sometimes a visual metaphor or evocative text.]**

</template>
<template #vi>

**[Minh họa khái niệm. Đôi khi một ẩn dụ thị giác hoặc vài chữ gợi.]**

</template>
</Parallel>

<Parallel>
<template #en>

[Context. A brief explanation of how the concept relates to other patterns. In some cases, a brief overview of the pattern.

</template>
<template #vi>

[Ngữ cảnh. Một giải thích ngắn về khái niệm liên hệ thế nào với các pattern khác. Trong một số trường hợp, một cái nhìn tổng quát ngắn về pattern.

</template>
</Parallel>

<Parallel>
<template #en>

However, much of the context discussion in this book is in the chapter introductions and other narrative segments, rather than within the patterns.

</template>
<template #vi>

Tuy nhiên, phần lớn thảo luận ngữ cảnh trong sách này nằm ở phần dẫn nhập chương và các đoạn tự thuật khác, chứ không nằm bên trong các pattern.

</template>
</Parallel>



<Parallel>
<template #en>

**[Problem discussion.]**

</template>
<template #vi>

**[Thảo luận vấn đề.]**

</template>
</Parallel>

<Parallel>
<template #en>

**Problem summary.**

</template>
<template #vi>

**Tóm tắt vấn đề.**

</template>
</Parallel>

<Parallel>
<template #en>

Discussion of the resolution of problem forces into a solution.

</template>
<template #vi>

Thảo luận về việc các lực của vấn đề được hóa giải thành một nghiệm.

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

**Solution summary.**

</template>
<template #vi>

**Tóm tắt nghiệm.**

</template>
</Parallel>

<Parallel>
<template #en>

Consequences. Implementation considerations. Examples.

</template>
<template #vi>

Hệ quả. Các cân nhắc cài đặt. Ví dụ.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch18/misc-096.png" alt="illustration" />

<Parallel>
<template #en>

Resulting context: A brief explanation of how the pattern leads to later patterns.

</template>
<template #vi>

Ngữ cảnh kết quả: Một giải thích ngắn về pattern dẫn tới những pattern sau nó thế nào.

</template>
</Parallel>

<Parallel>
<template #en>

[Discussion of implementation challenges. In Alexander's original format, this discussion would have been folded into the section describing the resolution of the problem, and I have often followed Alexander's organization in this book. But some patterns demand lengthier discussions of implementation. To keep the core pattern discussion tight, I have moved such long implementation discussions out, after the pattern.

</template>
<template #vi>

[Thảo luận về các thử thách cài đặt. Trong định dạng gốc của Alexander, thảo luận này lẽ ra được gấp vào mục mô tả sự hóa giải của vấn đề, và tôi đã thường theo tổ chức của Alexander trong sách này. Nhưng một số pattern đòi những thảo luận cài đặt dài hơn. Để phần thảo luận lõi của pattern giữ được gọn, tôi đã đưa những thảo luận cài đặt dài như vậy ra khỏi pattern, đặt sau nó.

</template>
</Parallel>

<Parallel>
<template #en>

Also, lengthy examples, particularly those that combine multiple patterns, are often outside the patterns.]

</template>
<template #vi>

Ngoài ra, những ví dụ dài, đặc biệt là các ví dụ ghép nhiều pattern, thường nằm ngoài các pattern.]

</template>
</Parallel>

