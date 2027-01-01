---
title: "BOUNDED CONTEXT"
description: "Bounded Context — bối cảnh giới hạn"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 14: Giữ gìn tính nguyên vẹn của mô hình</span><span class=\"nav-en\">Chapter 14: Maintaining Model Integrity</span></span>"
  link: "/ch14/chapter-intro"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Tích hợp liên tục</span><span class=\"nav-en\">CONTINUOUS INTEGRATION</span></span>"
  link: "/ch14/continuous-integration"
---

<BiHeading anchor="bounded-context" en="BOUNDED CONTEXT" vi="Bounded Context — bối cảnh giới hạn" />

<Parallel>
<template #en>

Cells can exist because their membranes define what is in and out and determine what can pass.

</template>
<template #vi>

Tế bào tồn tại được vì màng tế bào xác định cái gì ở bên trong và bên ngoài, đồng thời kiểm soát cái gì có thể đi qua.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch14/misc-060.png" alt="illustration" />

<Parallel>
<template #en>

Multiple models coexist on big projects, and this works fine in many cases. Different models apply in different contexts. For example, you may have to integrate your new software with an external system over which your team has no control. A situation like this is probably clear to everyone as a distinct context where the model under development doesn't apply, but other situations can be more vague and confusing. In the story that opened this chapter, two teams were working on different functionality for the same new system. Were they working on the same model? Their intention was to share at least part of what they did, but there was no demarcation to tell them what they did or did not share. And they had no process in place to hold a shared model together or quickly detect divergences. They realized they had diverged only after their system's behavior suddenly became unpredictable.

</template>
<template #vi>

Nhiều mô hình cùng tồn tại trong các dự án lớn, và điều đó hoạt động tốt trong nhiều trường hợp. Các mô hình khác nhau áp dụng trong các context khác nhau. Ví dụ, bạn có thể phải tích hợp phần mềm mới với một hệ thống bên ngoài mà nhóm của bạn không kiểm soát được. Một tình huống như vậy có lẽ ai cũng hiểu rõ là một context riêng biệt nơi mô hình đang phát triển không áp dụng, nhưng các tình huống khác có thể mơ hồ và gây nhầm lẫn hơn. Trong câu chuyện mở đầu chương này, hai nhóm đang làm các tính năng khác nhau cho cùng một hệ thống mới. Họ có đang làm việc trên cùng một mô hình không? Ý định của họ là chia sẻ ít nhất một phần công việc, nhưng không có ranh giới nào cho họ biết họ chia sẻ cái gì và không chia sẻ cái gì. Và họ không có quy trình nào để duy trì một mô hình chung hoặc nhanh chóng phát hiện sự phân kỳ. Họ chỉ nhận ra mình đã phân kỳ sau khi hành vi của hệ thống đột nhiên trở nên không thể đoán trước.

</template>
</Parallel>

<Parallel>
<template #en>

Even a single team can end up with multiple models. Communication can lapse, leading to subtly conflicting interpretations of the model. Older code often reflects an earlier conception of the model that is subtly different from the current model.

</template>
<template #vi>

Ngay cả một nhóm duy nhất cũng có thể rốt cuộc có nhiều mô hình. Giao tiếp có thể bị gián đoạn, dẫn đến những cách hiểu mâu thuẫn tinh vi về mô hình. Mã cũ thường phản ánh khái niệm ban đầu về mô hình, khác biệt tinh tế so với mô hình hiện tại.

</template>
</Parallel>

<Parallel>
<template #en>

Everyone is aware that the data format of another system is different and calls for a data conversion, but this is only the mechanical dimension of the problem. More fundamental is the difference in the

</template>
<template #vi>

Ai cũng biết định dạng dữ liệu của hệ thống khác là khác nhau và cần chuyển đổi dữ liệu, nhưng đó chỉ là chiều cơ học của vấn đề. Cơ bản hơn là sự khác biệt trong

</template>
</Parallel>

<BiHeading anchor="bounded-context-s1" en="BOUNDED CONTEXTS Are Not MODULES" vi="BOUNDED CONTEXT không phải là MODULE" />

<Parallel>
<template #en>

The issues are confused sometimes, but these are different patterns with different motivations. True, when two sets of objects are recognized as making up different models, they are almost always placed in separate MODULES. Doing so does provide different name spaces (essential for different CONTEXTS) and some demarcation.

</template>
<template #vi>

Đôi khi hai vấn đề bị nhầm lẫn với nhau, nhưng đây là hai pattern khác nhau với động cơ khác nhau. Đúng là khi hai tập hợp đối tượng được nhận ra là thuộc về các mô hình khác nhau, chúng hầu như luôn được đặt vào các module riêng biệt. Làm như vậy cung cấp các không gian tên khác nhau (thiết yếu cho các context khác nhau) và một số phân ranh giới.

</template>
</Parallel>

<Parallel>
<template #en>

But MODULES also organize the elements within one model; they don't necessarily communicate an intention to separate CONTEXTS. The separate name spaces that MODULES create within a BOUNDED CONTEXT actually make it harder to spot accidental model fragmentation.

</template>
<template #vi>

Nhưng các module cũng tổ chức các phần tử bên trong một mô hình; chúng không nhất thiết truyền đạt ý định tách biệt context. Các không gian tên riêng biệt mà module tạo ra bên trong một bounded context thực ra làm khó phát hiện hơn sự phân mảnh mô hình vô tình.

</template>
</Parallel>

<Parallel>
<template #en>

models implicit in the two systems. When the discrepancy is not with an external system, but within the same code base, it is even less likely to be recognized. Yet this happens on all large team projects.

</template>
<template #vi>

các mô hình ẩn trong hai hệ thống. Khi sự không khớp không phải với một hệ thống bên ngoài mà trong cùng một codebase, càng ít có khả năng bị nhận ra hơn. Thế nhưng điều này xảy ra trong mọi dự án nhóm lớn.

</template>
</Parallel>

<Parallel>
<template #en>

Multiple models are in play on any large project. Yet when code based on distinct models is combined, software becomes buggy, unreliable, and difficult to understand. Communication among team members becomes confused. It is often unclear in what context a model should not be applied.

</template>
<template #vi>

Nhiều mô hình đang hoạt động trong bất kỳ dự án lớn nào. Thế nhưng khi mã dựa trên các mô hình khác nhau được kết hợp, phần mềm trở nên lỗi, không đáng tin cậy và khó hiểu. Giao tiếp giữa các thành viên nhóm trở nên hỗn loạn. Thường không rõ trong context nào thì một mô hình không nên được áp dụng.

</template>
</Parallel>

<Parallel>
<template #en>

Failure to keep things straight is ultimately revealed when the running code doesn't work right, but the problem starts in the way teams are organized and the way people interact. Therefore, to clarify the context of a model, we have to look at both the project and its end products (code, database schemas, and so on).

</template>
<template #vi>

Việc không giữ mọi thứ rõ ràng cuối cùng sẽ bị phơi bày khi mã chạy không đúng, nhưng vấn đề bắt đầu từ cách các nhóm được tổ chức và cách mọi người tương tác với nhau. Do đó, để làm rõ context của một mô hình, chúng ta phải nhìn vào cả dự án lẫn các sản phẩm đầu ra của nó (mã, schema cơ sở dữ liệu, v.v.).

</template>
</Parallel>

<Parallel>
<template #en>

A model applies in a context. The context may be a certain part of the code, or the work of a particular team. For a model invented in a brainstorming session, the context could be limited to that particular conversation. The context of a model used in an example in this book is that particular example section and any later discussion of it. The model context is whatever set of conditions must apply in order to be able to say that the terms in a model have a specific meaning.

</template>
<template #vi>

Một mô hình áp dụng trong một context. Context đó có thể là một phần nhất định của mã, hoặc công việc của một nhóm cụ thể. Đối với một mô hình được phát minh trong một buổi brainstorming, context có thể chỉ giới hạn trong cuộc trò chuyện đó. Context của một mô hình được dùng làm ví dụ trong cuốn sách này là phần ví dụ cụ thể đó và bất kỳ thảo luận nào về nó sau đó. Context của mô hình là bất kỳ tập hợp điều kiện nào phải được áp dụng để có thể nói rằng các thuật ngữ trong mô hình có một nghĩa cụ thể.

</template>
</Parallel>

<Parallel>
<template #en>

To begin to solve the problems of multiple models, we need to define explicitly the scope of a particular model as a bounded part of a software system within which a single model will apply and will be kept as unified as possible. This definition has to be reconciled with the team organization.

</template>
<template #vi>

Để bắt đầu giải quyết các vấn đề của nhiều mô hình, chúng ta cần xác định tường minh phạm vi của một mô hình cụ thể như một phần giới hạn của hệ thống phần mềm, trong đó một mô hình duy nhất sẽ áp dụng và được giữ nhất quán nhất có thể. Định nghĩa này phải được điều chỉnh theo tổ chức nhóm.

</template>
</Parallel>

<Parallel>
<template #en>

Therefore:

</template>
<template #vi>

Do đó:

</template>
</Parallel>

<Parallel>
<template #en>

Explicitly define the context within which a model applies. Explicitly set boundaries in terms of team organization, usage within specific parts of the application, and physical manifestations such as code bases and database schemas. Keep the model strictly consistent within these bounds, but don't be distracted or confused by issues outside.

</template>
<template #vi>

Xác định tường minh context trong đó một mô hình áp dụng. Thiết lập ranh giới rõ ràng về mặt tổ chức nhóm, phạm vi sử dụng trong các phần cụ thể của ứng dụng, và các biểu hiện vật lý như codebase và schema cơ sở dữ liệu. Giữ mô hình nhất quán chặt chẽ trong những ranh giới đó, nhưng đừng bị phân tâm hay nhầm lẫn bởi các vấn đề bên ngoài.

</template>
</Parallel>

<Parallel>
<template #en>

A BOUNDED CONTEXT delimits the applicability of a particular model so that team members have a clear and shared understanding of what has to be consistent and how it relates to other CONTEXTS. Within that CONTEXT, work to keep the model logically unified, but do not worry about applicability outside those bounds. In other CONTEXTS, other models apply, with differences in terminology, in concepts and rules, and in dialects of the UBIQUITOUS LANGUAGE.

</template>
<template #vi>

Một bounded context xác định giới hạn áp dụng của một mô hình cụ thể để các thành viên nhóm có sự hiểu biết rõ ràng và chung về những gì phải nhất quán và nó liên quan đến các context khác như thế nào. Trong context đó, hãy nỗ lực giữ mô hình nhất quán về mặt logic, nhưng đừng lo lắng về khả năng áp dụng bên ngoài những ranh giới đó. Trong các context khác, các mô hình khác áp dụng, với sự khác biệt về thuật ngữ, khái niệm và quy tắc, và phương ngữ của UBIQUITOUS LANGUAGE.

</template>
</Parallel>

<Parallel>
<template #en>

By drawing an explicit boundary, you can keep the model pure, and therefore potent, where it is applicable. At the same time, you avoid confusion when shifting your attention to other CONTEXTS. Integration across the boundaries necessarily will involve some translation, which you can analyze explicitly.

</template>
<template #vi>

Bằng cách vẽ một ranh giới tường minh, bạn có thể giữ mô hình thuần khiết và do đó mạnh mẽ ở nơi nó được áp dụng. Đồng thời, bạn tránh được sự nhầm lẫn khi chuyển sự chú ý sang các context khác. Việc tích hợp qua các ranh giới nhất thiết sẽ liên quan đến một số chuyển đổi mà bạn có thể phân tích tường minh.

</template>
</Parallel>

<BiHeading anchor="bounded-context-s2" en="Example" vi="Ví dụ" />

<BiHeading anchor="bounded-context-s3" en="Booking Context" vi="Booking Context" />

<Parallel>
<template #en>

A shipping company has an internal project to develop a new application for booking cargo. This application is to be driven by an object model. What is the BOUNDED CONTEXT within which this model applies? To answer this question, we have to look at what is happening on the project. Keep in mind, this is a look at the project as it is, not as it ideally should be.

</template>
<template #vi>

Một công ty vận tải biển có một dự án nội bộ để phát triển một ứng dụng mới cho việc đặt chỗ hàng hóa. Ứng dụng này được dẫn dắt bởi một mô hình đối tượng. Bounded context mà mô hình này áp dụng là gì? Để trả lời câu hỏi này, chúng ta phải nhìn vào những gì đang xảy ra trong dự án. Lưu ý, đây là cái nhìn về dự án như nó đang là, không phải như nó lý tưởng nên là.

</template>
</Parallel>

<Parallel>
<template #en>

One project team is working on the booking application itself. They are not expected to modify the model objects, but the application they are building has to display and manipulate those objects. This team is a consumer of the model. The model is valid within the application (its primary consumer), and therefore the booking application is in bounds.

</template>
<template #vi>

Một nhóm dự án đang làm việc trên bản thân ứng dụng đặt chỗ. Họ không được phép sửa đổi các đối tượng mô hình, nhưng ứng dụng họ đang xây dựng phải hiển thị và thao tác với những đối tượng đó. Nhóm này là người tiêu thụ mô hình. Mô hình có giá trị trong ứng dụng (người tiêu thụ chính của nó), do đó ứng dụng đặt chỗ nằm trong ranh giới.

</template>
</Parallel>

<Parallel>
<template #en>

The completed bookings have to be passed to the legacy cargotracking system. A decision was made up front that the new model would depart from that of the legacy, so the legacy cargo-tracking system is outside the boundary. Necessary translation between the new model and the legacy is to be the responsibility of the legacy maintenance team. The translation mechanism is not driven by the model. It is not in the BOUNDED CONTEXT. (It is part of the boundary itself, which will be discussed in CONTEXT MAP.) It is good that translation is out of CONTEXT (not based on the model). It would be unrealistic to ask the legacy team to make any real use of the model because their primary work is out of CONTEXT.

</template>
<template #vi>

Các đặt chỗ đã hoàn thành phải được chuyển sang hệ thống theo dõi hàng hóa cũ (legacy). Một quyết định đã được đưa ra từ trước rằng mô hình mới sẽ tách biệt khỏi mô hình của hệ thống cũ, vì vậy hệ thống theo dõi hàng hóa cũ nằm ngoài ranh giới. Việc chuyển đổi cần thiết giữa mô hình mới và hệ thống cũ thuộc trách nhiệm của nhóm bảo trì hệ thống cũ. Cơ chế chuyển đổi không được dẫn dắt bởi mô hình. Nó không nằm trong bounded context. (Nó là một phần của ranh giới, điều sẽ được thảo luận trong Context Map.) Điều tốt là việc chuyển đổi nằm ngoài context (không dựa trên mô hình). Sẽ không thực tế khi yêu cầu nhóm hệ thống cũ thực sự sử dụng mô hình vì công việc chính của họ nằm ngoài context.

</template>
</Parallel>

<Parallel>
<template #en>

The team responsible for the model deals with the whole life cycle of each object, including persistence. Because this team has control of the database schema, they've been deliberately keeping the object-relational mapping straightforward. In other words, the schema is being driven by the model and therefore is in bounds.

</template>
<template #vi>

Nhóm chịu trách nhiệm về model xử lý toàn bộ vòng đời của mỗi object, bao gồm cả việc lưu trữ. Vì nhóm này kiểm soát schema cơ sở dữ liệu, họ đã cố tình giữ cho việc ánh xạ object-relational đơn giản. Nói cách khác, schema đang được dẫn dắt bởi model và do đó nằm trong ranh giới.

</template>
</Parallel>

<Parallel>
<template #en>

Yet another team is working on a model and application for scheduling the voyages of the cargo ships. The scheduling and booking teams were initiated together, and both teams had intended to produce a single, unified system. The two teams have casually coordinated with each other, and they occasionally share objects, but they are not systematic about it. They are not working in the same BOUNDED CONTEXT. This is a risk, because they do not think of themselves as working on separate models. To the extent they integrate, there will be problems unless they put in place processes to manage the situation. (The SHARED KERNEL, discussed later in this chapter, might be a good choice.) The first step, though, is to recognize the situation as it is. They are not in the same CONTEXT and should stop trying to share code until some changes are made.

</template>
<template #vi>

Một nhóm khác đang làm việc trên một model và ứng dụng để lên lịch các chuyến đi của tàu chở hàng. Các nhóm lên lịch và đặt chỗ được khởi động cùng nhau, và cả hai nhóm đã có ý định tạo ra một hệ thống đơn nhất, thống nhất. Hai nhóm đã phối hợp không chính thức với nhau, và đôi khi chia sẻ các object, nhưng họ không hệ thống hóa. Họ không làm việc trong cùng một BOUNDED CONTEXT. Đây là một rủi ro, vì họ không nghĩ mình đang làm việc trên các model riêng biệt. Ở mức độ họ tích hợp, sẽ có vấn đề trừ khi họ thiết lập các quy trình để quản lý tình huống. (SHARED KERNEL, được thảo luận sau trong chương này, có thể là một lựa chọn tốt.) Nhưng bước đầu tiên là nhận ra tình huống như nó đang là. Họ không trong cùng một CONTEXT và nên ngừng cố chia sẻ code cho đến khi có một số thay đổi được thực hiện.

</template>
</Parallel>

<Parallel>
<template #en>

This BOUNDED CONTEXT is made up of all those aspects of the system that are driven by this particular model: the model objects, the database schema that persists the model objects, and the booking application. Two teams work primarily in this CONTEXT: the modeling team and the application team. Information has to be exchanged with the legacy tracking system, and the legacy team has primary responsibility for the translation at this boundary, with cooperation from the modeling team. There is no clearly defined relationship between the booking model and the voyage schedule model, and defining that relationship should be one of those teams' first actions. In the meantime, they should be very careful about sharing code or data.

</template>
<template #vi>

BOUNDED CONTEXT này bao gồm tất cả những khía cạnh của hệ thống được dẫn dắt bởi model cụ thể này: các object model, schema cơ sở dữ liệu lưu trữ các object model, và ứng dụng đặt chỗ. Hai nhóm làm việc chủ yếu trong CONTEXT này: nhóm modeling và nhóm ứng dụng. Thông tin phải được trao đổi với hệ thống theo dõi kế thừa, và nhóm kế thừa có trách nhiệm chính cho việc dịch thuật tại ranh giới này, với sự hợp tác của nhóm modeling. Không có mối quan hệ được xác định rõ ràng giữa model đặt chỗ và model lịch trình hành trình, và việc xác định mối quan hệ đó nên là một trong những hành động đầu tiên của các nhóm. Trong khi chờ đợi, họ nên rất cẩn thận về việc chia sẻ code hoặc dữ liệu.

</template>
</Parallel>

<Parallel>
<template #en>

So, what has been gained by defining this BOUNDED CONTEXT? For the teams working in CONTEXT: clarity. Those two teams know they must stay consistent with one model. They make design decisions in that knowledge and watch for fractures. For the teams outside: freedom. They don't have to walk in the gray zone, not using the same model, yet somehow feeling they should. But the most concrete gain in this particular case is probably realizing the risk of the informal sharing between the booking model team and the voyage schedule team. To avoid problems, they really need to decide on the cost/benefit trade-offs of sharing and put in processes to make it work. This won't happen unless everyone understands where the bounds of the model contexts are.

</template>
<template #vi>

Vậy, lợi ích của việc xác định BOUNDED CONTEXT này là gì? Đối với các nhóm làm việc trong CONTEXT: sự rõ ràng. Hai nhóm đó biết họ phải duy trì nhất quán với một model. Họ đưa ra các quyết định thiết kế với kiến thức đó và theo dõi các vết nứt. Đối với các nhóm bên ngoài: sự tự do. Họ không phải bước vào vùng xám, không sử dụng cùng một model, nhưng bằng cách nào đó cảm thấy họ nên làm vậy. Nhưng lợi ích cụ thể nhất trong trường hợp cụ thể này có lẽ là nhận ra rủi ro của việc chia sẻ không chính thức giữa nhóm model đặt chỗ và nhóm lịch trình hành trình. Để tránh các vấn đề, họ thực sự cần quyết định về sự đánh đổi chi phí/lợi ích của việc chia sẻ và thiết lập các quy trình để làm cho nó hoạt động. Điều này sẽ không xảy ra trừ khi mọi người hiểu các ranh giới của các model context ở đâu.

</template>
</Parallel>

<Parallel>
<template #en>

❊ ❊ ❊

</template>
<template #vi>

❊ ❊ ❊

</template>
</Parallel>

<Parallel>
<template #en>

Of course, boundaries are special places. The relationships between a BOUNDED CONTEXT and its neighbors require care and attention. The CONTEXT MAP charts the territory, giving the big picture of the CONTEXTS and their connections, while several patterns define the nature of the various relationships between CONTEXTS. And a process of CONTINUOUS INTEGRATION preserves unity of the model within a BOUNDED CONTEXT.

</template>
<template #vi>

Tất nhiên, các ranh giới là những nơi đặc biệt. Các mối quan hệ giữa một BOUNDED CONTEXT và các hàng xóm của nó đòi hỏi sự quan tâm và chú ý. CONTEXT MAP lập bản đồ địa hình, cho thấy bức tranh toàn cảnh của các CONTEXT và các kết nối của chúng, trong khi một số mẫu xác định bản chất của các mối quan hệ khác nhau giữa các CONTEXT. Và một quá trình TÍCH HỢP LIÊN TỤC bảo tồn tính thống nhất của model trong một BOUNDED CONTEXT.

</template>
</Parallel>

<Parallel>
<template #en>

But before proceeding to all that, what does it look like when unification of a model is breaking down? How do you recognize conceptual splinters?

</template>
<template #vi>

Nhưng trước khi tiến đến tất cả những điều đó, một model hợp nhất đang sụp đổ trông như thế nào? Làm thế nào để nhận ra các mảnh vỡ khái niệm?

</template>
</Parallel>

<BiHeading anchor="bounded-context-s4" en="Recognizing Splinters Within a BOUNDED CONTEXT" vi="Nhận biết các mảnh vỡ trong một BOUNDED CONTEXT" />

<Parallel>
<template #en>

Many symptoms may indicate unrecognized model differences. Some of the most obvious are when coded interfaces don't match up. More subtly, unexpected behavior is a likely sign. The CONTINUOUS INTEGRATION process with automated tests can help catch these kinds of problems. But the early warning is usually a confusion of language.

</template>
<template #vi>

Nhiều triệu chứng có thể chỉ ra sự khác biệt model không được nhận ra. Một số rõ ràng nhất là khi các interface code không khớp với nhau. Tinh tế hơn, hành vi bất ngờ là dấu hiệu có thể xảy ra. Quá trình TÍCH HỢP LIÊN TỤC với các bài kiểm tra tự động có thể giúp phát hiện những loại vấn đề này. Nhưng cảnh báo sớm thường là sự nhầm lẫn về ngôn ngữ.

</template>
</Parallel>

<Parallel>
<template #en>

Combining elements of distinct models causes two categories of problems: duplicate concepts and false cognates. Duplication of concepts means that there are two model elements (and attendant implementations) that actually represent the same concept. Every time this information changes, it has to be updated in two places with conversions. Every time new knowledge leads to a change in one of the objects, the other has to be reanalyzed and changed too. Except the reanalysis doesn't happen in reality, so the result is two versions of the same concept that follow different rules and even have different data. On top of that, the team members must learn not one but two ways of doing the same thing, along with all the ways they are being synchronized.

</template>
<template #vi>

Kết hợp các phần tử của các model riêng biệt gây ra hai loại vấn đề: khái niệm trùng lặp và nhận thức giả. Sự trùng lặp khái niệm có nghĩa là có hai phần tử model (và các triển khai đi kèm) thực sự đại diện cho cùng một khái niệm. Mỗi khi thông tin này thay đổi, nó phải được cập nhật ở hai nơi với các chuyển đổi. Mỗi khi kiến thức mới dẫn đến sự thay đổi ở một trong các object, cái kia cũng phải được phân tích lại và thay đổi. Ngoại trừ việc phân tích lại không xảy ra trong thực tế, vì vậy kết quả là hai phiên bản của cùng một khái niệm theo các quy tắc khác nhau và thậm chí có dữ liệu khác nhau. Trên hết, các thành viên nhóm phải học không phải một mà hai cách thực hiện cùng một việc, cùng với tất cả các cách chúng đang được đồng bộ hóa.

</template>
</Parallel>

<Parallel>
<template #en>

False cognates may be slightly less common, but more insidiously harmful. This is the case when two people who are using the same term (or implemented object) think they are talking about the same thing, but really are not. The example in the beginning of this chapter (two different business activities both called Charge) is typical, but conflicts can be even subtler when the two definitions are actually related to the same aspect in the domain, but have been conceptualized in slightly different ways. False cognates lead to development teams that step on each other's code, databases that have weird contradictions, and confusion in communication within the team. The term false cognate is ordinarily applied to natural languages. For example, English speakers learning Spanish often misuse the word embarazada. This word does not mean "embarrassed"; it means "pregnant." Oops.

</template>
<template #vi>

Nhận thức giả có thể ít phổ biến hơn một chút, nhưng gây hại một cách tinh vi hơn. Đây là trường hợp khi hai người đang sử dụng cùng một thuật ngữ (hoặc object được triển khai) nghĩ rằng họ đang nói về cùng một điều, nhưng thực ra thì không phải vậy. Ví dụ trong đầu chương này (hai hoạt động kinh doanh khác nhau đều được gọi là Charge) là điển hình, nhưng xung đột có thể còn tinh tế hơn khi hai định nghĩa thực sự liên quan đến cùng một khía cạnh trong miền, nhưng đã được khái niệm hóa theo những cách khác nhau một chút. Nhận thức giả dẫn đến các nhóm phát triển giẫm lên code của nhau, cơ sở dữ liệu có những mâu thuẫn kỳ lạ, và nhầm lẫn trong giao tiếp trong nhóm. Thuật ngữ "nhận thức giả" thường được áp dụng cho các ngôn ngữ tự nhiên. Ví dụ, người nói tiếng Anh học tiếng Tây Ban Nha thường dùng sai từ "embarazada". Từ này không có nghĩa là "embarrassed" (xấu hổ); nó có nghĩa là "pregnant" (có thai).

</template>
</Parallel>

<Parallel>
<template #en>

When you detect these problems, your team will have to make a decision. You may want to pull the model back together and refine the processes to prevent fragmentation. Or the fragmentation may be a result of groups who want to pull the model in different directions for good reasons, and you may decide to let them develop independently. Dealing with these issues is the subject of the remaining patterns in this chapter.

</template>
<template #vi>

Khi bạn phát hiện ra các vấn đề này, nhóm của bạn sẽ phải đưa ra quyết định. Bạn có thể muốn kéo model trở lại với nhau và tinh chỉnh các quy trình để ngăn sự phân mảnh. Hoặc sự phân mảnh có thể là kết quả của các nhóm muốn kéo model theo các hướng khác nhau vì những lý do chính đáng, và bạn có thể quyết định để chúng phát triển độc lập. Giải quyết những vấn đề này là chủ đề của các mẫu còn lại trong chương này.

</template>
</Parallel>

