---
title: "Digging Out Concepts"
description: "Đào tìm khái niệm"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 9: Biểu hiện hóa các khái niệm ngầm</span><span class=\"nav-en\">Chapter 9: Making Implicit Concepts Explicit</span></span>"
  link: "/ch09/chapter-intro"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Ràng buộc tường minh</span><span class=\"nav-en\">Explicit Constraints</span></span>"
  link: "/ch09/explicit-constraints"
---

<BiHeading anchor="digging-out-concepts" en="Digging Out Concepts" vi="Đào tìm khái niệm" />

<Parallel>
<template #en>

Developers have to sensitize themselves to the hints that reveal lurking implicit concepts, and sometimes they have to proactively search them out. Most such discoveries come from listening to the language of the team, scrutinizing awkwardness in the design and seeming contradictions in the statements of experts, mining the literature of the domain, and doing lots and lots of experimentation.

</template>
<template #vi>

Các nhà phát triển phải nhạy bén với những gợi ý tiết lộ các khái niệm ngầm đang ẩn náu, và đôi khi phải chủ động tìm kiếm chúng. Phần lớn những phát hiện như vậy đến từ việc lắng nghe ngôn ngữ của đội nhóm, xem xét kỹ những chỗ lúng túng trong thiết kế và những mâu thuẫn rõ ràng trong phát biểu của các chuyên gia, khai thác tài liệu về domain, và thực nghiệm rất nhiều.

</template>
</Parallel>

<BiHeading anchor="digging-out-concepts-s1" en="Listen to Language" vi="Lắng nghe ngôn ngữ" />

<Parallel>
<template #en>

You may remember an experience like this: The users have always talked about some item on a report. The item is compiled from attributes of various objects and maybe even a direct database query. The same data set is assembled in another part of the application in order to present or report or derive something. But you have never seen the need for an object. Probably, you have never really understood what the users meant by a particular term and had not realized it was important.

</template>
<template #vi>

Bạn có thể đã từng trải qua tình huống như thế này: người dùng lâu nay vẫn nhắc đến một mục nào đó trên một báo cáo. Mục đó được tổng hợp từ các thuộc tính của nhiều đối tượng khác nhau, thậm chí từ một truy vấn cơ sở dữ liệu trực tiếp. Cùng tập dữ liệu đó lại được tập hợp ở một chỗ khác trong ứng dụng để hiển thị, tổng hợp hoặc suy diễn thêm. Nhưng bạn chưa bao giờ thấy cần phải tạo một object cho nó. Nhiều khả năng bạn chưa thực sự hiểu người dùng muốn nói gì bằng một thuật ngữ cụ thể và không nhận ra tầm quan trọng của nó.

</template>
</Parallel>

<Parallel>
<template #en>

Then suddenly a light comes on in your head. The name of the item on that report designates an important domain concept. You talk excitedly with your experts about your new insight. Maybe they show relief that you finally got it. Maybe they yawn because they've taken it for granted all along. Either way, you start to draw model diagrams on the board that fill in for some hand waving that you've always done before. The users correct you on the details of how the new model connects, but you can tell that there is a change in the quality of the discussion. You and the users understand each other more precisely, and demonstrations of model interactions to solve specific scenarios have become more natural. The language of the domain model has become more powerful. You refactor the code to reflect the new model and find you have a cleaner design.

</template>
<template #vi>

Rồi đột nhiên một tia sáng lóe lên trong đầu bạn. Tên của mục trên báo cáo đó đặt tên cho một khái niệm domain quan trọng. Bạn hào hứng trao đổi với các chuyên gia về phát hiện mới của mình. Có thể họ thở phào vì cuối cùng bạn đã hiểu ra. Có thể họ thờ ơ vì họ đã coi điều đó là hiển nhiên từ lâu. Dù sao, bạn bắt đầu phác thảo sơ đồ mô hình lên bảng để thay thế cho những cử chỉ mơ hồ mà bạn vẫn dùng trước đây. Người dùng chỉnh sửa bạn về chi tiết cách mô hình mới kết nối, nhưng bạn nhận ra rằng chất lượng cuộc thảo luận đã thay đổi. Bạn và người dùng hiểu nhau chính xác hơn, và những minh họa về tương tác mô hình để giải quyết các tình huống cụ thể trở nên tự nhiên hơn. Ngôn ngữ của mô hình domain trở nên mạnh mẽ hơn. Bạn tái cấu trúc code để phản ánh mô hình mới và thấy thiết kế gọn gàng hơn.

</template>
</Parallel>

<Parallel>
<template #en>

Listen to the language the domain experts use. Are there terms that succinctly state something complicated? Are they correcting your word choice (perhaps diplomatically)? Do the puzzled looks on their faces go away when you use a particular phrase? These are hints of a concept that might benefit the model.

</template>
<template #vi>

Hãy lắng nghe ngôn ngữ mà các chuyên gia domain dùng. Có thuật ngữ nào diễn đạt gọn một điều phức tạp không? Họ có đang sửa lại cách dùng từ của bạn (dù lịch sự)? Vẻ bối rối trên mặt họ có biến mất khi bạn dùng một cụm từ nhất định? Đó là những dấu hiệu của một khái niệm có thể làm giàu thêm cho mô hình.

</template>
</Parallel>

<Parallel>
<template #en>

This is not the old "nouns are objects" notion. Hearing a new word produces a lead, which you follow up with conversation and knowledge crunching, with the goal of carving out a clean, useful concept. When the users or domain experts use vocabulary that is nowhere in the design, that is a warning sign. It is a doubly strong warning when both the developers and the domain experts are using terms that are not in the design.

</template>
<template #vi>

Đây không phải quan niệm cũ "danh từ là object". Nghe thấy một từ mới chỉ là manh mối để theo đuổi qua trò chuyện và tổng hợp kiến thức, với mục tiêu tách ra một khái niệm rõ ràng, hữu ích. Khi người dùng hoặc chuyên gia domain dùng những từ không có trong thiết kế, đó là dấu hiệu cảnh báo. Cảnh báo còn mạnh hơn gấp đôi khi cả nhà phát triển lẫn chuyên gia domain đều đang dùng những thuật ngữ không xuất hiện trong thiết kế.

</template>
</Parallel>

<Parallel>
<template #en>

Or perhaps it is better to look at it as an opportunity. The UBIQUITOUS LANGUAGE is made up of the vocabulary that pervades speech, documents, model diagrams, and even code. If a term is absent from the design, it is an opportunity to improve the model and design by including it.

</template>
<template #vi>

Hay hơn, hãy nhìn nhận đó là một cơ hội. UBIQUITOUS LANGUAGE được tạo nên từ vốn từ vựng thấm đẫm trong lời nói, tài liệu, sơ đồ mô hình, và ngay cả code. Nếu một thuật ngữ vắng mặt trong thiết kế, đó là cơ hội để cải thiện mô hình và thiết kế bằng cách đưa nó vào.

</template>
</Parallel>

<BiHeading anchor="digging-out-concepts-s2" en="Example" vi="Ví dụ" />

<BiHeading anchor="digging-out-concepts-s3" en="Hearing a Missing Concept in the Shipping Model" vi="Phát hiện khái niệm còn thiếu trong mô hình vận tải" />

<Parallel>
<template #en>

The team had already developed a working application that could book a cargo. They were starting to build an "operations support" application that would help juggle the work orders for loading and unloading cargos at the origin and destination and at transfers between ships.

</template>
<template #vi>

Đội nhóm đã xây dựng xong một ứng dụng đặt hàng có khả năng đặt chỗ cho cargo. Họ đang bắt đầu xây dựng ứng dụng "hỗ trợ vận hành" để giúp điều phối các lệnh công việc bốc dỡ cargo tại điểm xuất phát, điểm đến và tại các điểm trung chuyển giữa các tàu.

</template>
</Parallel>

<Parallel>
<template #en>

The booking application used a routing engine to plan the trip for a cargo. Each leg of the journey was stored in a row of a database table, indicating the ID of the vessel voyage (a particular voyage by a particular ship) slated to carry the cargo, the location where it would be loaded, and the location where it would be unloaded.

</template>
<template #vi>

Ứng dụng đặt hàng dùng một routing engine để lập kế hoạch hành trình cho cargo. Mỗi chặng của hành trình được lưu trong một hàng của bảng cơ sở dữ liệu, ghi rõ ID của chuyến tàu (một chuyến đi cụ thể của một con tàu cụ thể) dự kiến chở cargo, cảng bốc hàng và cảng dỡ hàng.

</template>
</Parallel>

<figure id="fig-9-1" data-figs="9.1">
  <img src="/figs/ch09/fig-9-1.png" alt="Fig. 9.1" />
  <figcaption><strong>Fig. 9.1</strong> <br><strong>Hình 9.1</strong> </figcaption>
</figure>

<Parallel>
<template #en>

Let's eavesdrop on a conversation (heavily abbreviated) between the developer and a shipping expert.

</template>
<template #vi>

Hãy cùng nghe lén một cuộc trò chuyện (đã được lược bớt nhiều) giữa nhà phát triển và một chuyên gia vận tải.

</template>
</Parallel>

<Parallel>
<template #en>

Figure 9.2

</template>
<template #vi>

Hình 9.2

</template>
</Parallel>

<Parallel>
<template #en>

- Developer: I want to make sure the "cargo bookings" table has all the data that the operations application will need.
- Expert: They're going to need the whole itinerary for the Cargo. What information does it have now?
- Developer: The cargo ID, the vessel voyage, the loading port, and the unloading port for each leg.
- Expert: What about the date? Operations will need to contract handling work based on the expected times.
- Developer: Well, that can be derived from the schedule of the vessel voyage. The table data is normalized.
- Expert: Yes, it is normal to need the date. Operations people use these kinds of itineraries to plan for upcoming handling work.
- Developer: Yeah . . . OK, they'll definitely have access to the dates. The operations management application will be able to provide the whole loading and unloading sequence, with the date of each handling operation. The "itinerary," I guess you would say.
- Expert: Good. The itinerary is the main thing they'll need. Actually, you know, the booking application has a menu item that will print an itinerary or e-mail it to the customer. Can you use that somehow?
- Developer: That's just a report, I think. We won't be able to base the operations application on that.
- [Developer looks thoughtful, then excited.]
- Developer: So, this itinerary is really the link between booking and operations.
- Expert: Yes, and some customer relations, too.
- Developer: [Sketching a diagram on the whiteboard.] So would you say it is something like this?

</template>
<template #vi>

- Nhà phát triển: Tôi muốn đảm bảo bảng "cargo bookings" có đủ dữ liệu mà ứng dụng vận hành sẽ cần.
- Chuyên gia: Họ sẽ cần toàn bộ hành trình của Cargo. Hiện tại bảng có những thông tin gì?
- Nhà phát triển: ID cargo, chuyến tàu, cảng bốc hàng và cảng dỡ hàng cho mỗi chặng.
- Chuyên gia: Còn ngày thì sao? Vận hành sẽ cần ngày để ký hợp đồng xử lý dựa trên thời gian dự kiến.
- Nhà phát triển: À, cái đó có thể suy ra từ lịch trình của chuyến tàu. Dữ liệu trong bảng đã được chuẩn hóa.
- Chuyên gia: Đúng, thông thường cần có ngày. Người vận hành dùng những hành trình kiểu này để lập kế hoạch cho các công việc bốc dỡ sắp tới.
- Nhà phát triển: Vâng... OK, họ chắc chắn sẽ có quyền truy cập vào ngày. Ứng dụng quản lý vận hành sẽ cung cấp được toàn bộ chuỗi bốc dỡ, kèm ngày của từng thao tác. Cái "hành trình," tôi đoán bạn sẽ gọi như vậy.
- Chuyên gia: Tốt. Hành trình là thứ chính họ cần. À, bạn biết không, ứng dụng đặt hàng có một mục menu để in hành trình hoặc gửi email cho khách hàng. Bạn có thể dùng cái đó không?
- Nhà phát triển: Cái đó chỉ là báo cáo thôi, tôi nghĩ vậy. Chúng ta không thể xây ứng dụng vận hành dựa trên đó.
- [Nhà phát triển trầm ngâm, rồi hứng khởi.]
- Nhà phát triển: Vậy, hành trình này thực sự là mắt xích nối giữa đặt hàng và vận hành.
- Chuyên gia: Đúng, và cả một phần quan hệ khách hàng nữa.
- Nhà phát triển: [Phác thảo sơ đồ lên bảng trắng.] Vậy bạn có nói đó là thứ gì đó kiểu như thế này không?

</template>
</Parallel>

<Parallel>
<template #en>

Expert: Yes, that looks basically right. For each leg you'd like to see the vessel voyage, the load and unload location, and time.

</template>
<template #vi>

Chuyên gia: Đúng, trông cơ bản đúng rồi. Với mỗi chặng bạn cần thấy chuyến tàu, cảng bốc và dỡ hàng, và thời gian.

</template>
</Parallel>

<figure id="fig-9-3" data-figs="9.3">
  <img src="/figs/ch09/fig-9-3.png" alt="Fig. 9.3" />
  <figcaption><strong>Fig. 9.3</strong> <br><strong>Hình 9.3</strong> </figcaption>
</figure>

<Parallel>
<template #en>

- Developer: So once we create the Leg object, it can derive the times from the vessel voyage schedule. We can make the Itinerary object our main point of contact with the operations application. And we can rewrite that itinerary report to use this, so we'll get the domain logic back into the domain layer.
- Expert: I didn't follow all of that, but you are right that the two main uses for the Itinerary are in the report in booking and in the operations application.
- Developer: Hey! We can make the Routing Service interface return an itinerary object instead of putting the data in the database table. That way the routing engine doesn't need to know about our tables.
- Expert: Huh?
- Developer: I mean, I'll make the routing engine just return an Itinerary. Then it can be saved in the database by the booking application when the rest of the booking is saved.
- Expert: You mean it isn't that way now?!

</template>
<template #vi>

- Nhà phát triển: Vậy khi tạo object Leg, nó có thể suy ra thời gian từ lịch chuyến tàu. Chúng ta có thể đặt object Itinerary là điểm liên lạc chính với ứng dụng vận hành. Và chúng ta có thể viết lại báo cáo hành trình kia dùng cái này, như thế logic domain sẽ quay về đúng tầng domain.
- Chuyên gia: Tôi không theo kịp hết, nhưng đúng là hai mục đích chính của Itinerary là trong báo cáo của đặt hàng và trong ứng dụng hỗ trợ vận hành.
- Nhà phát triển: Hay đấy! Chúng ta có thể cho Routing Service trả về một object itinerary thay vì ghi dữ liệu vào bảng cơ sở dữ liệu. Như vậy routing engine không cần biết gì về các bảng của chúng ta.
- Chuyên gia: Hả?
- Nhà phát triển: Ý tôi là, tôi sẽ làm cho routing engine chỉ trả về một Itinerary. Rồi nó sẽ được ứng dụng đặt hàng lưu vào cơ sở dữ liệu khi phần còn lại của việc đặt hàng được lưu.
- Chuyên gia: Ý bạn là bây giờ nó không làm vậy à?!

</template>
</Parallel>

<Parallel>
<template #en>

The developer then went off to talk with the other developers involved in the routing process. They hashed out the changes to the model and the implications for the design, calling on the shipping experts when needed. They came up with the diagram in <FigRef figs="9.3">Figure 9.3</FigRef>.

</template>
<template #vi>

Nhà phát triển sau đó đi trao đổi với các nhà phát triển khác tham gia vào quy trình định tuyến. Họ cùng nhau thảo luận về những thay đổi đối với mô hình và tác động đến thiết kế, gọi các chuyên gia vận tải vào khi cần. Họ đưa ra sơ đồ trong <FigRef figs="9.3">Hình 9.3</FigRef>.

</template>
</Parallel>

<Parallel>
<template #en>

Next, the developers refactored the code to reflect the new model. They did it in a series of two or three refactorings, but in quick succession, within a week, except for simplifying the itinerary report in the booking application, which they took care of early the following week.

</template>
<template #vi>

Các nhà phát triển sau đó tái cấu trúc code để phản ánh mô hình mới. Họ thực hiện qua hai hoặc ba bước tái cấu trúc nối tiếp nhau, hoàn thành trong vòng một tuần, ngoại trừ việc đơn giản hóa báo cáo hành trình trong ứng dụng đặt hàng được xử lý vào đầu tuần sau.

</template>
</Parallel>

<Parallel>
<template #en>

The developer had been listening closely enough to the shipping expert to notice how important the concept of an "itinerary" was to him. True, all the data was already being collected, and the behavior was implicit in the itinerary report, but the explicit Itinerary as part of the model opened up opportunities.

</template>
<template #vi>

Nhà phát triển đã lắng nghe chuyên gia vận tải đủ chăm chú để nhận ra khái niệm "hành trình" quan trọng đến mức nào với ông ấy. Đúng là toàn bộ dữ liệu đã được thu thập và hành vi đã ẩn trong báo cáo hành trình, nhưng việc đưa Itinerary tường minh vào mô hình đã mở ra nhiều cơ hội.

</template>
</Parallel>

<Parallel>
<template #en>

Benefits of refactoring to the explicit Itinerary object:

</template>
<template #vi>

Lợi ích của việc tái cấu trúc sang object Itinerary tường minh:

</template>
</Parallel>

<Parallel>
<template #en>

1. Defining the interface of the Routing Service more expressively
2. Decoupling the Routing Service from the booking database tables
3. Clarifying the relationship between the booking application and the operations support application (the sharing of the Itinerary object)
4. Reducing duplication, because the Itinerary derives loading/unloading times for both the booking report and the operations support application
5. Removing domain logic from the booking report and placing it in the isolated domain layer
6. Expanding the UBIQUITOUS LANGUAGE, allowing a more precise discussion of the model and design between developers and domain experts and among the developers themselves

</template>
<template #vi>

1. Định nghĩa interface của Routing Service rõ ràng hơn
2. Tách biệt Routing Service khỏi các bảng cơ sở dữ liệu của đặt hàng
3. Làm rõ mối quan hệ giữa ứng dụng đặt hàng và ứng dụng hỗ trợ vận hành (thông qua việc chia sẻ object Itinerary)
4. Giảm trùng lặp, vì Itinerary suy ra thời gian bốc/dỡ hàng cho cả báo cáo đặt hàng lẫn ứng dụng hỗ trợ vận hành
5. Loại bỏ logic domain khỏi báo cáo đặt hàng và đưa nó vào tầng domain được cô lập
6. Mở rộng UBIQUITOUS LANGUAGE, cho phép thảo luận chính xác hơn về mô hình và thiết kế giữa nhà phát triển và chuyên gia domain, cũng như giữa các nhà phát triển với nhau

</template>
</Parallel>

<BiHeading anchor="digging-out-concepts-s4" en="Scrutinize Awkwardness" vi="Nhìn vào những chỗ lúng túng" />

<Parallel>
<template #en>

The concept you need is not always floating on the surface, emerging in conversation or documents. You may have to dig and invent. The place to dig is the most awkward part of your design. The place where procedures are doing complicated things that are hard to explain. The place where every new requirement seems to add complexity.

</template>
<template #vi>

Khái niệm bạn cần không phải lúc nào cũng nổi lên trên bề mặt, xuất hiện trong cuộc trò chuyện hay tài liệu. Đôi khi bạn phải đào bới và sáng tạo. Chỗ cần đào là phần lúng túng nhất trong thiết kế của bạn — nơi mà các thủ tục đang làm những việc phức tạp khó giải thích, nơi mà mỗi yêu cầu mới đều làm tăng thêm độ phức tạp.

</template>
</Parallel>

<Parallel>
<template #en>

Sometimes it can be hard to recognize that there even is a missing concept. You may have objects doing all the work but find some of the responsibilities awkward. Or, if you do realize something is missing, a model solution may elude you.

</template>
<template #vi>

Đôi khi rất khó nhận ra rằng ngay cả một khái niệm đang bị thiếu. Bạn có thể có các object đang đảm nhận toàn bộ công việc nhưng lại thấy một số trách nhiệm trong số đó có vẻ lúng túng. Hoặc nếu bạn nhận ra có điều gì đó còn thiếu, một giải pháp mô hình phù hợp vẫn có thể lảng tránh bạn.

</template>
</Parallel>

<Parallel>
<template #en>

Now you have to actively engage the domain experts in the search. If you are lucky, they may enjoy playing with ideas and experimenting with the model. If you are not that lucky, you and your fellow developers will have to come up with the ideas, using the domain expert as a validator, watching for discomfort or recognition on his or her face.

</template>
<template #vi>

Lúc này bạn cần chủ động mời các chuyên gia domain tham gia tìm kiếm. Nếu may mắn, họ có thể thích thú với việc chơi với ý tưởng và thử nghiệm mô hình. Nếu không may mắn như vậy, bạn và các đồng nghiệp sẽ phải tự nghĩ ra ý tưởng, dùng chuyên gia domain như người xác nhận, quan sát vẻ khó chịu hay đồng thuận trên mặt họ.

</template>
</Parallel>

<BiHeading anchor="digging-out-concepts-s5" en="Example" vi="Ví dụ" />

<BiHeading anchor="digging-out-concepts-s6" en="Earning Interest the Hard Way" vi="Tính lãi theo cách khó" />

<Parallel>
<template #en>

The next story is set in a hypothetical financial company that invests in commercial loans and other interest-bearing assets. An application that tracks those investments and the earnings from them has been evolving incrementally, feature by feature. Each night, one component was to run as a batch script, calculating all interest and fees for the day and then recording them appropriately in the company's accounting software.

</template>
<template #vi>

Câu chuyện tiếp theo diễn ra tại một công ty tài chính giả định chuyên đầu tư vào các khoản vay thương mại và các tài sản sinh lãi khác. Một ứng dụng theo dõi các khoản đầu tư đó cùng thu nhập từ chúng đã được xây dựng theo từng tính năng. Mỗi đêm, một thành phần được chạy như một batch script, tính toán toàn bộ lãi và phí trong ngày rồi ghi chúng vào phần mềm kế toán của công ty.

</template>
</Parallel>

<figure id="fig-9-4" data-figs="9.4">
  <img src="/figs/ch09/fig-9-4.png" alt="Fig. 9.4" />
  <figcaption><strong>Fig. 9.4</strong> An awkward model<br><strong>Hình 9.4</strong> Một model còn lúng túng</figcaption>
</figure>

<Parallel>
<template #en>

The nightly batch script iterated through each Asset, telling each to calculateInterestForDate() on that day's date. The script took the return value (the amount earned) and passed this amount, along with the name of a specific ledger, to a SERVICE that provided the public interface of the accounting program. That software posted the amount to the named ledger. The script went through a similar process to get the day's fees from each Asset, posting them to a different ledger.

</template>
<template #vi>

Batch script chạy đêm duyệt qua từng Asset, yêu cầu mỗi asset `calculateInterestForDate()` với ngày hiện tại. Script lấy giá trị trả về (số tiền đã kiếm) và truyền giá trị đó, cùng tên một sổ cái cụ thể, vào một SERVICE cung cấp giao diện công khai của phần mềm kế toán. Phần mềm đó ghi số tiền vào sổ cái được chỉ định. Script thực hiện quy trình tương tự để lấy phí trong ngày từ mỗi Asset, ghi chúng vào một sổ cái khác.

</template>
</Parallel>

<Parallel>
<template #en>

A developer had been struggling with the increasing complexity of calculating interest. She started to suspect an opportunity for a model better suited to the task. This developer asked her favorite domain expert to help her dig into the problem area.

</template>
<template #vi>

Một nhà phát triển đã vật lộn với sự phức tạp ngày càng tăng của việc tính lãi. Cô bắt đầu nghi ngờ có cơ hội cho một mô hình phù hợp hơn với bài toán này. Cô nhờ chuyên gia domain yêu thích của mình giúp đào sâu vào vấn đề.

</template>
</Parallel>

<Parallel>
<template #en>

- Developer: Our Interest Calculator is getting out of hand.
- Expert: That is a complicated part. We still have more cases we've been holding back.
- Developer: I know. We can add new interest types by substituting a different Interest Calculator. But what we're having the most trouble with right now is all these special cases when they don't pay the interest on schedule.
- Expert: Those really aren't special cases. There's a lot of flexibility in when people pay.
- Developer: Back when we factored out the Interest Calculator from the Asset, it helped a lot. We may need to break it up more.
- Expert: OK.
- Developer: I was thinking you might have a way of talking about this interest calculation.
- Expert: What do you mean?
- Developer: Well, for example, we're tracking the interest due but unpaid within an accounting period. Do you have a name for that?
- Expert: Well, we don't really do it like that. The interest earned and the payment are quite separate postings.
- Developer: So you don't need that number?
- Expert: Well, sometimes we might look at it, but it isn't the way we do business.
- Developer: OK, so if the payment and interest are separate, maybe we should model them that way. How does this look? [Sketching on whiteboard]

</template>
<template #vi>

- Nhà phát triển: Interest Calculator của chúng ta đang mất kiểm soát rồi.
- Chuyên gia: Đó là phần phức tạp. Chúng ta vẫn còn nhiều trường hợp đang trì hoãn chưa xử lý.
- Nhà phát triển: Tôi biết. Chúng ta có thể thêm loại lãi mới bằng cách thay thế Interest Calculator khác. Nhưng điều đang gây khó khăn nhất lúc này là tất cả những trường hợp đặc biệt khi họ không trả lãi đúng lịch.
- Chuyên gia: Thực ra đó không phải là trường hợp đặc biệt. Có rất nhiều linh hoạt về thời điểm người ta trả tiền.
- Nhà phát triển: Hồi trước khi chúng ta tách Interest Calculator ra khỏi Asset, nó giúp ích nhiều. Có lẽ cần chia nhỏ hơn nữa.
- Chuyên gia: Được.
- Nhà phát triển: Tôi đang nghĩ có lẽ bạn có cách nói về phép tính lãi này.
- Chuyên gia: Ý bạn là sao?
- Nhà phát triển: Ví dụ, chúng ta đang theo dõi lãi đến hạn nhưng chưa thanh toán trong một kỳ kế toán. Bạn có tên nào cho cái đó không?
- Chuyên gia: À, chúng tôi không thực sự làm theo cách đó. Lãi kiếm được và khoản thanh toán là hai bút toán riêng biệt.
- Nhà phát triển: Vậy bạn không cần con số đó?
- Chuyên gia: Đôi khi chúng tôi có thể nhìn vào, nhưng đó không phải cách chúng tôi làm việc kinh doanh.
- Nhà phát triển: OK, vậy nếu thanh toán và lãi là riêng biệt, có lẽ chúng ta nên mô hình hóa chúng theo cách đó. Cái này trông thế nào? [Phác thảo lên bảng]

</template>
</Parallel>

<figure id="fig-9-5" data-figs="9.5">
  <img src="/figs/ch09/fig-9-5.png" alt="Fig. 9.5" />
  <figcaption><strong>Fig. 9.5</strong> <br><strong>Hình 9.5</strong> </figcaption>
</figure>

<Parallel>
<template #en>

- Expert: It makes sense, I guess. But you just moved it from one place to another.
- Developer: Except now the Interest Calculator only keeps track of interest earned, and the Payment keeps that number separately. It hasn't simplified it a lot, but does it better reflect your business practice?
- Expert: Ah. I see. Could we have interest history, too? Like the Payment History.
- Developer: Yes, that has been requested as a new feature. But that could have been added onto the original design.
- Expert: Oh. Well, when I saw interest and Payment History separated like that, I thought you were breaking up the interest to organize it more like the Payment History. Do you know anything about accrual basis accounting?
- Developer: Please explain.
- Expert: Each day, or whenever the schedule calls for, we have an interest accrual that gets posted to a ledger. The payments are posted a different way. This aggregate you have here is a little awkward.
- Developer: You're saying that if we keep a list of "accruals," they could be aggregated or . . . "posted" as needed.
- Expert: Probably posted on the accrual date, but yes, aggregated anytime. Fees work the same way, posted to a different ledger, of course.

</template>
<template #vi>

- Chuyên gia: Có lý đấy, tôi đoán vậy. Nhưng bạn chỉ chuyển nó từ chỗ này sang chỗ khác thôi.
- Nhà phát triển: Nhưng bây giờ Interest Calculator chỉ theo dõi lãi kiếm được, còn Payment lưu con số đó riêng biệt. Nó chưa đơn giản hóa nhiều, nhưng nó phản ánh thực tiễn kinh doanh của bạn tốt hơn không?
- Chuyên gia: À. Tôi hiểu rồi. Chúng ta có thể có lịch sử lãi không? Giống như Payment History vậy.
- Nhà phát triển: Có, cái đó đã được yêu cầu như một tính năng mới. Nhưng nó có thể được thêm vào thiết kế ban đầu.
- Chuyên gia: Ồ. Khi tôi thấy lãi và Payment History được tách ra như vậy, tôi nghĩ bạn đang chia nhỏ lãi để tổ chức giống Payment History hơn. Bạn có biết gì về kế toán theo cơ sở tích lũy không?
- Nhà phát triển: Vui lòng giải thích.
- Chuyên gia: Mỗi ngày, hoặc theo lịch định kỳ, chúng tôi có một khoản tích lũy lãi (accrual) được ghi vào sổ cái. Các khoản thanh toán được ghi theo cách khác. Aggregate mà bạn có ở đây hơi lúng túng.
- Nhà phát triển: Ý bạn là nếu chúng ta lưu một danh sách "accruals", chúng có thể được tổng hợp hoặc... "ghi sổ" khi cần.
- Chuyên gia: Có thể ghi sổ vào ngày accrual, nhưng đúng, tổng hợp bất kỳ lúc nào. Phí cũng hoạt động tương tự, ghi vào sổ cái khác, tất nhiên.

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="9.6">Figure 9.6</FigRef>

</template>
<template #vi>

<FigRef figs="9.6">Hình 9.6</FigRef>

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="9.7">Figure 9.7</FigRef>

</template>
<template #vi>

<FigRef figs="9.7">Hình 9.7</FigRef>

</template>
</Parallel>

<Parallel>
<template #en>

Developer: Actually, the interest calculation would be simpler if it was done just for one day, or period. And then we could just hang on to them all. How about this?

</template>
<template #vi>

Nhà phát triển: Thực ra, việc tính lãi sẽ đơn giản hơn nếu chỉ tính cho một ngày hoặc một kỳ. Và sau đó chúng ta có thể giữ lại tất cả. Cái này thế nào?

</template>
</Parallel>

<figure id="fig-9-7" data-figs="9.7">
  <img src="/figs/ch09/fig-9-7.png" alt="Fig. 9.7" />
  <figcaption><strong>Fig. 9.7</strong> <br><strong>Hình 9.7</strong> </figcaption>
</figure>

<Parallel>
<template #en>

Expert: Sure. It looks good. I'm not sure why this would be easier for you. But basically, what makes any asset valuable is what it can accrue in interest, fees, and so on.

</template>
<template #vi>

Chuyên gia: Được, trông ổn đấy. Tôi không chắc tại sao cái này lại dễ hơn với bạn. Nhưng về cơ bản, thứ làm cho bất kỳ tài sản nào có giá trị chính là những gì nó có thể tích lũy từ lãi, phí, v.v.

</template>
</Parallel>

<Parallel>
<template #en>

Developer: You said fees work the same way? They . . . what was it . . . post to different ledgers?

</template>
<template #vi>

Nhà phát triển: Bạn nói phí cũng hoạt động tương tự? Chúng... cái gì đó... ghi vào sổ cái khác?

</template>
</Parallel>

<figure id="fig-9-6" data-figs="9.6">
  <img src="/figs/ch09/fig-9-6.png" alt="Fig. 9.6" />
  <figcaption><strong>Fig. 9.6</strong> <br><strong>Hình 9.6</strong> </figcaption>
</figure>

<Parallel>
<template #en>

Developer: With this model, we get the interest calculation, or rather, the accrual calculation logic that was in the Interest Calculator separated from tracking. And I hadn't noticed until now how much duplication there is in the Fee Calculator. Also, now the different kinds of fees can easily be added.

</template>
<template #vi>

Nhà phát triển: Với mô hình này, chúng ta tách logic tính accrual vốn nằm trong Interest Calculator ra khỏi việc theo dõi. Và tôi mới nhận ra bây giờ có bao nhiêu trùng lặp trong Fee Calculator. Ngoài ra, giờ có thể dễ dàng thêm các loại phí khác nhau.

</template>
</Parallel>

<Parallel>
<template #en>

Expert: Yes, the calculation was correct before, but I can see everything now.

</template>
<template #vi>

Chuyên gia: Đúng, phép tính trước đây đã đúng, nhưng bây giờ tôi có thể thấy toàn bộ bức tranh.

</template>
</Parallel>

<Parallel>
<template #en>

Because the Calculator classes hadn't been directly coupled with other parts of the design, this was a fairly easy refactoring. The developer was able to rewrite the unit tests to use the new language in a few hours and had the new design working late the next day. She ended up with this.

</template>
<template #vi>

Vì các lớp Calculator chưa được ghép trực tiếp với các phần khác của thiết kế, đây là một bước tái cấu trúc khá dễ. Nhà phát triển có thể viết lại unit test dùng ngôn ngữ mới trong vài tiếng và hoàn thành thiết kế mới vào cuối ngày hôm sau. Kết quả cuối cùng của cô là thế này.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch09/misc-035.png" alt="illustration" />

<Parallel>
<template #en>

In the refactored application, the nightly batch script tells each Asset to calculateAccrualsThroughDate(). The return value is a collection of Accruals, each of whose amounts it posts to the indicated ledger.

</template>
<template #vi>

Trong ứng dụng sau khi tái cấu trúc, batch script chạy đêm yêu cầu mỗi Asset thực hiện calculateAccrualsThroughDate(). Giá trị trả về là một tập hợp các Accrual, mỗi khoản được ghi sổ theo sổ cái được chỉ định.

</template>
</Parallel>

<Parallel>
<template #en>

The new model has several advantages. The change

</template>
<template #vi>

Mô hình mới có một số ưu điểm. Thay đổi này:

</template>
</Parallel>

<Parallel>
<template #en>

1. Enriches the UBIQUITOUS LANGUAGE with the term "accrual"
2. Decouples accrual from payment
3. Moves domain knowledge (such as which ledger to post to) from the script and into the domain layer
4. Brings fees and interest together in a way that fits the business and eliminates duplication in the code

</template>
<template #vi>

1. Làm giàu UBIQUITOUS LANGUAGE bằng thuật ngữ "accrual"
2. Tách biệt accrual khỏi thanh toán
3. Chuyển domain knowledge (chẳng hạn ghi vào sổ cái nào) ra khỏi script và đưa vào tầng domain
4. Gộp phí và lãi lại theo cách phù hợp với nghiệp vụ, đồng thời loại bỏ trùng lặp trong code

</template>
</Parallel>

<Parallel>
<template #en>

5. Provides a straightforward path for adding new variations of fees and interest as Accrual Schedules

</template>
<template #vi>

5. Cung cấp hướng đi rõ ràng để thêm các biến thể mới của phí và lãi dưới dạng Accrual Schedules

</template>
</Parallel>

<Parallel>
<template #en>

This time, the developer had to dig for the new concepts she needed. She could see the awkwardness of the interest calculations and made a committed effort to look for a deeper answer.

</template>
<template #vi>

Lần này, nhà phát triển phải tự đào bới để tìm ra các khái niệm mới cô cần. Cô thấy rõ sự lúng túng trong các phép tính lãi và đã nỗ lực tìm kiếm một câu trả lời sâu hơn.

</template>
</Parallel>

<Parallel>
<template #en>

She was lucky to have an intelligent and motivated partner in the banking expert. With a more passive source of expertise, she would have made more false starts and depended more on other developers as brainstorming partners. Progress would have been slower, but still possible.

</template>
<template #vi>

Cô may mắn có một đối tác thông minh và nhiệt tình trong chuyên gia ngân hàng đó. Nếu nguồn chuyên môn thụ động hơn, cô sẽ phải thử sai nhiều hơn và phụ thuộc nhiều hơn vào các nhà phát triển khác như đối tác brainstorm. Tiến độ sẽ chậm hơn, nhưng vẫn khả thi.

</template>
</Parallel>

<BiHeading anchor="digging-out-concepts-s7" en="Contemplate Contradictions" vi="Suy ngẫm về những mâu thuẫn" />

<Parallel>
<template #en>

Different domain experts see things different ways based on their experience and needs. Even the same person provides information that is logically inconsistent after careful analysis. Such pesky contradictions, which we encounter all the time when digging into program requirements, can be great clues to deeper models. Some are just variations in terminology or are based on misunderstanding. But there is a residue where two factual statements by experts seem to contradict.

</template>
<template #vi>

Các chuyên gia domain khác nhau nhìn nhận mọi thứ theo cách khác nhau dựa trên kinh nghiệm và nhu cầu của họ. Ngay cả một người cũng có thể cung cấp thông tin mâu thuẫn về mặt logic sau khi phân tích kỹ. Những mâu thuẫn khó chịu như vậy, mà chúng ta gặp liên tục khi đào sâu vào yêu cầu phần mềm, lại có thể là những manh mối tuyệt vời dẫn đến các mô hình sâu hơn. Một số chỉ là biến thể thuật ngữ hoặc xuất phát từ hiểu nhầm. Nhưng vẫn còn những trường hợp mà hai phát biểu thực tế từ chuyên gia dường như mâu thuẫn nhau.

</template>
</Parallel>

<Parallel>
<template #en>

The astronomer Galileo once posed a paradox. The evidence of the senses clearly indicates that the Earth is stationary: people are not being blown off and falling behind. Yet Copernicus had made a compelling argument that the Earth was moving around the sun quite rapidly. Reconciling this might reveal something profound about how nature works.

</template>
<template #vi>

Nhà thiên văn học Galileo từng đặt ra một nghịch lý. Bằng chứng của giác quan rõ ràng chỉ ra rằng Trái Đất đứng yên: người ta không bị thổi bay và tụt lại phía sau. Tuy nhiên Copernicus đã lập luận thuyết phục rằng Trái Đất đang chuyển động quanh Mặt Trời với tốc độ khá nhanh. Việc dung hòa điều này có thể tiết lộ điều gì đó sâu sắc về cách tự nhiên vận hành.

</template>
</Parallel>

<Parallel>
<template #en>

Galileo devised a thought experiment. If a rider dropped a ball from a running horse, where would it fall? Of course, the ball would move along with the horse until it hit the ground by the horse's feet, just as if the horse were standing still. From this he deduced an early form of the idea of inertial frames of reference, solving the paradox and leading to a much more useful model of the physics of motion.

</template>
<template #vi>

Galileo nghĩ ra một thí nghiệm tư duy. Nếu một kỵ sĩ thả một quả bóng từ con ngựa đang chạy, nó sẽ rơi ở đâu? Tất nhiên, quả bóng sẽ chuyển động cùng con ngựa cho đến khi chạm đất ngay dưới chân ngựa, y hệt như khi ngựa đứng yên. Từ đó ông suy ra dạng sơ khai của ý tưởng về hệ quy chiếu quán tính, giải quyết nghịch lý và dẫn đến một mô hình vật lý chuyển động hữu ích hơn nhiều.

</template>
</Parallel>

<Parallel>
<template #en>

OK. Our contradictions are usually not so interesting, nor the implications so profound. Even so, this same pattern of thought often helps pierce the superficial layers of a problem domain into a deeper insight.

</template>
<template #vi>

Đúng vậy. Những mâu thuẫn của chúng ta thường không thú vị đến thế, hàm ý cũng không sâu sắc đến vậy. Dù sao, cùng kiểu tư duy đó thường giúp xuyên qua các lớp bề mặt của một problem domain để đạt đến hiểu biết sâu hơn.

</template>
</Parallel>

<Parallel>
<template #en>

It is not practical to reconcile all contradictions, and it may not even be desirable. (Chapter 14 delves into how to decide and how to manage the result.) However, even when a contradiction is left in place, contemplation of how two statements could both apply to the same external reality can be revealing.

</template>
<template #vi>

Không thực tế nếu cố dung hòa tất cả mâu thuẫn, và đôi khi cũng không đáng mong muốn. (Chương 14 đi sâu vào cách quyết định và quản lý kết quả.) Tuy nhiên, ngay cả khi để mâu thuẫn nguyên vẹn, việc suy ngẫm xem hai phát biểu có thể cùng áp dụng cho một thực tế bên ngoài như thế nào thường rất có tính gợi mở.

</template>
</Parallel>

<BiHeading anchor="digging-out-concepts-s8" en="Read the Book" vi="Đọc tài liệu chuyên ngành" />

<Parallel>
<template #en>

Don't overlook the obvious when seeking model concepts. In many fields, you can find books that explain the fundamental concepts and conventional wisdom. You still have to work with your own domain experts to distill the part relevant to your problem and to crunch it into something suited to object-oriented software. But you may be able to start with a coherent, deeply considered view.

</template>
<template #vi>

Đừng bỏ qua những điều hiển nhiên khi tìm kiếm khái niệm mô hình. Trong nhiều lĩnh vực, bạn có thể tìm thấy sách giải thích các khái niệm nền tảng và kiến thức phổ quát. Bạn vẫn phải làm việc với chuyên gia domain của mình để chắt lọc phần liên quan đến vấn đề của bạn và biến nó thành thứ phù hợp với phần mềm hướng đối tượng. Nhưng bạn có thể bắt đầu với một góc nhìn mạch lạc, được cân nhắc kỹ.

</template>
</Parallel>

<BiHeading anchor="digging-out-concepts-s9" en="Example" vi="Ví dụ" />

<BiHeading anchor="digging-out-concepts-s10" en="Earning Interest by the Book" vi="Tính lãi theo sách giáo khoa" />

<Parallel>
<template #en>

Let's imagine a different scenario for the investment-tracking application discussed in the previous example. Just as before, the story starts with the developer realizing that the design is getting unwieldy, particularly the Interest Calculator. But in this scenario, the domain expert's primary responsibilities lie elsewhere, and he doesn't have much interest in helping the software development project. In this scenario, the developer couldn't turn to the expert for a brainstorming session to probe for the missing concepts she suspected to be lurking under the surface.

</template>
<template #vi>

Hãy tưởng tượng một kịch bản khác cho ứng dụng theo dõi đầu tư đã thảo luận ở ví dụ trước. Cũng như trước, câu chuyện bắt đầu với nhà phát triển nhận ra thiết kế đang trở nên cồng kềnh, đặc biệt là Interest Calculator. Nhưng trong kịch bản này, trách nhiệm chính của chuyên gia domain nằm ở nơi khác và ông ấy không mấy hứng thú giúp dự án phát triển phần mềm. Nhà phát triển không thể nhờ chuyên gia ngồi brainstorm để thăm dò các khái niệm còn thiếu mà cô nghi ngờ đang ẩn bên dưới bề mặt.

</template>
</Parallel>

<Parallel>
<template #en>

Instead, she went to the bookstore. After a little browsing, she found an introductory accounting book she liked, and she skimmed it. She discovered a whole system of well-defined concepts. An excerpt that particularly fired her thinking:

</template>
<template #vi>

Thay vào đó, cô ra hiệu sách. Sau khi lướt qua một chút, cô tìm được một cuốn sách kế toán nhập môn vừa ý và đọc lướt nó. Cô phát hiện ra một hệ thống khái niệm được định nghĩa rõ ràng. Một đoạn đặc biệt khơi dậy suy nghĩ của cô:

</template>
</Parallel>

<Parallel>
<template #en>

Accrual Basis Accounting. This method recognizes income when it is earned, even if it is not paid. All expenses also show when they are incurred whether they have been paid for or billed to be paid at a later date. Any obligation due, including taxes, will be shown as expense.

</template>
<template #vi>

Kế toán theo cơ sở tích lũy. Phương pháp này ghi nhận thu nhập khi nó phát sinh, ngay cả khi chưa được thanh toán. Tất cả chi phí cũng được ghi nhận khi phát sinh, dù đã thanh toán hay chưa hoặc sẽ được thanh toán sau. Mọi nghĩa vụ đến hạn, kể cả thuế, đều được ghi nhận là chi phí.

</template>
</Parallel>

<Parallel>
<template #en>

- -Finance and Accounting: How to Keep Your Books and Manage Your Finances Without an MBA, a CPA or a Ph.D., by Suzanne Caplan (Adams Media, 2000)

</template>
<template #vi>

- - *Finance and Accounting: How to Keep Your Books and Manage Your Finances Without an MBA, a CPA or a Ph.D.*, Suzanne Caplan (Adams Media, 2000)

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="9.9">Figure 9.9</FigRef> A somewhat deeper model based on book learning

</template>
<template #vi>

<FigRef figs="9.9">Hình 9.9</FigRef> Một mô hình sâu hơn đôi chút dựa trên học từ sách

</template>
</Parallel>

<Parallel>
<template #en>

The developer no longer needed to reinvent accounting. After some brainstorming with another developer, she came up with a model.

</template>
<template #vi>

Nhà phát triển không còn cần phải tự phát minh lại kế toán nữa. Sau một buổi brainstorm cùng một nhà phát triển khác, cô đưa ra một mô hình.

</template>
</Parallel>

<figure id="fig-9-9" data-figs="9.9">
  <img src="/figs/ch09/fig-9-9.png" alt="Fig. 9.9" />
  <figcaption><strong>Fig. 9.9</strong> A somewhat deeper model based on book learning<br><strong>Hình 9.9</strong> Một model sâu hơn đôi chút dựa trên học từ sách</figcaption>
</figure>

<Parallel>
<template #en>

She did not have the insight that Assets are income generators, and so the Calculators are still there. The knowledge of ledgers is still in the application, rather than the domain layer where it probably belongs. But she did separate the issue of payment from the accrual of income, which was the most problematic area, and she introduced the word "accrual" into the model and into the UBIQUITOUS LANGUAGE. Further refinement could come with later iterations.

</template>
<template #vi>

Cô chưa đạt đến tầm nhìn rằng chính Asset là thứ tạo ra thu nhập, nên các Calculator vẫn còn đó. Kiến thức về các sổ cái vẫn nằm trong ứng dụng, thay vì ở tầng domain — nơi nó nhiều khả năng thuộc về. Nhưng cô đã tách riêng vấn đề thanh toán khỏi việc tích lũy thu nhập, vốn là vùng rối rắm nhất, và đưa từ "accrual" vào mô hình cũng như vào UBIQUITOUS LANGUAGE. Các lần tinh chỉnh về sau có thể tiếp tục hoàn thiện.

</template>
</Parallel>

<Parallel>
<template #en>

When she did finally have the chance to talk with the domain expert, he was quite surprised. It was the first time a programmer had shown a glimmer of interest in what he did. Due to the way his responsibilities were assigned, the expert never engaged with her, sitting down to go over the model, as happened in the previous scenario. However, because this developer's knowledge allowed her to ask better questions, from then on the expert did listen to her carefully, and he made a special effort to answer her questions promptly.

</template>
<template #vi>

Khi cuối cùng cô có dịp trò chuyện với chuyên gia domain, ông ấy khá ngạc nhiên. Đó là lần đầu tiên một lập trình viên tỏ ra quan tâm đến công việc của ông. Vì cách phân công trách nhiệm, chuyên gia chưa bao giờ cùng cô ngồi rà soát mô hình như ở kịch bản trước. Tuy nhiên, vì vốn hiểu biết cho phép cô đặt câu hỏi tốt hơn, từ đó chuyên gia lắng nghe cô chăm chú và đặc biệt cố gắng trả lời các câu hỏi của cô một cách kịp thời.

</template>
</Parallel>

<Parallel>
<template #en>

Of course, this is not an either-or proposition. Even with ample support from domain experts, it pays to look at the literature to get a grasp of the theory of the field. Most businesses do not have models refined to the level of accounting or finance, but in many there have been thinkers in the field who have organized and abstracted the common practices of the business.

</template>
<template #vi>

Tất nhiên, đây không phải chuyện chọn một trong hai. Ngay cả khi được các chuyên gia domain hỗ trợ đầy đủ, việc đọc tài liệu để nắm lý thuyết của lĩnh vực vẫn đáng công. Phần lớn doanh nghiệp không có mô hình được tinh chỉnh đến mức kế toán hay tài chính, nhưng ở nhiều lĩnh vực đã có những nhà tư duy tổ chức và trừu tượng hóa các thông lệ phổ biến của nghiệp vụ.

</template>
</Parallel>

<Parallel>
<template #en>

Yet another option the developer had was to read something written by another software professional with development experience in this domain. For example, Chapter 6 of the book Analysis Patterns: Reusable Object Models (Fowler 1997) would have sent her in quite a different direction, not necessarily better or worse. Such reading would not have provided an off-the-shelf solution. It would have given several new starting points for her own experiments, along with the distilled experience of people who have traveled the territory. She would have been spared reinventing the wheel. Chapter 11, "Applying Analysis Patterns," will delve further into this option.

</template>
<template #vi>

Một lựa chọn khác nữa dành cho nhà phát triển là đọc thứ gì đó do một chuyên gia phần mềm khác có kinh nghiệm phát triển trong chính domain này viết ra. Chẳng hạn, Chương 6 của cuốn *Analysis Patterns: Reusable Object Models* (Fowler 1997) đã có thể đưa cô theo một hướng khá khác, chưa hẳn tốt hơn hay kém hơn. Cách đọc như vậy không cung cấp sẵn giải pháp đóng hộp. Nó cho cô thêm vài điểm khởi đầu mới cho các thử nghiệm của chính mình, kèm kinh nghiệm đã được chưng cất của những người từng đi qua vùng đất ấy. Cô được khỏi việc phát minh lại bánh xe. Chương 11, "Áp dụng các analysis pattern", sẽ bàn sâu hơn về lựa chọn này.

</template>
</Parallel>

<BiHeading anchor="digging-out-concepts-s11" en="Try, Try Again" vi="Thử đi thử lại" />

<Parallel>
<template #en>

The examples I've given don't convey the amount of trial and error involved. I might follow half a dozen leads in conversation before finding one that seems clear and useful enough to try out in the model. I'll end up replacing that one at least once later, as additional experience and knowledge crunching serve up better ideas. A modeler/designer cannot afford to get attached to his own ideas.

</template>
<template #vi>

Những ví dụ tôi đưa ra chưa truyền tải hết lượng thử-sai có trong thực tế. Tôi có thể lần theo chừng sáu manh mối trong hội thoại trước khi tìm được một khái niệm đủ rõ ràng và hữu ích để đưa vào mô hình thử. Rồi ít nhất một lần sau đó tôi sẽ thay nó, khi kinh nghiệm dày thêm và việc chắt lọc tri thức gợi ra ý tưởng tốt hơn. Người làm model và thiết kế không nên quá gắn bó với ý tưởng của chính mình.

</template>
</Parallel>

<Parallel>
<template #en>

All these changes of direction are not just thrashing. Each change embeds deeper insight into the model. Each refactoring leaves the design more supple, easier to change the next time, ready to bend in the places that turn out to need to bend.

</template>
<template #vi>

Tất cả những lần đổi hướng đó không phải là loạn phương án. Mỗi lần thay đổi cài đặt một hiểu biết sâu hơn vào mô hình. Mỗi lần tái cấu trúc để lại một thiết kế mềm dẻo hơn, dễ thay đổi hơn ở lần sau, sẵn sàng uốn cong đúng những chỗ về sau hóa ra cần phải uốn.

</template>
</Parallel>

<Parallel>
<template #en>

There really is no choice, anyway. Experimentation is the way to learn what works and doesn't. Trying to avoid missteps in design will result in a lower quality result because it will be based on less experience. And it can easily take longer than a series of quick experiments.

</template>
<template #vi>

Dù sao thì cũng chẳng còn lựa chọn nào khác. Thực nghiệm chính là cách học xem cái gì chạy được và cái gì không. Cố tránh vấp váp trong thiết kế sẽ cho kết quả chất lượng thấp hơn, vì nó được xây trên ít kinh nghiệm hơn. Và nó dễ dàng tốn nhiều thời gian hơn cả một chuỗi thử nghiệm nhanh.

</template>
</Parallel>

<BiHeading anchor="digging-out-concepts-s12" en="How to Model Less Obvious Kinds of Concepts" vi="Mô hình hóa những loại khái niệm không hiển nhiên" />

<Parallel>
<template #en>

The object-oriented paradigm leads us to look for and invent certain kinds of concepts. Things, even very abstract ones such as "accruals," are the meat of most object models, along with the actions those things take. These are the "nouns and verbs" that introductory objectoriented design books talk about. But other important categories of concepts can be made explicit in a model as well.

</template>
<template #vi>

Paradigm hướng đối tượng dẫn ta đi tìm và sáng tạo những loại khái niệm nhất định. Các "vật", kể cả những thứ trừu tượng lắm như "accrual", cùng với những hành động mà các vật đó thực hiện, là phần thịt của hầu hết các object model. Đó chính là "danh từ và động từ" mà các sách nhập môn thiết kế hướng đối tượng vẫn nói đến. Nhưng những nhóm khái niệm quan trọng khác cũng có thể được biểu hiện hóa tường minh trong một model.

</template>
</Parallel>

<Parallel>
<template #en>

I'll discuss three such categories that were not obvious to me when I started with objects. My designs became sharper with each one of these I learned.

</template>
<template #vi>

Tôi sẽ bàn ba nhóm khái niệm như vậy, vốn không hiển nhiên với tôi lúc mới bắt đầu với object. Thiết kế của tôi trở nên sắc bén hơn với mỗi nhóm tôi học được.

</template>
</Parallel>

<Parallel>
<template #en>

Figure 9.10

</template>
<template #vi>

Hình 9.10

</template>
</Parallel>






