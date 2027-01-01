---
title: "Part III: Refactoring Toward Deeper Insight"
description: "Phần III: Tái cấu trúc hướng tới hiểu biết sâu hơn"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Nhìn lại lần cuối</span><span class=\"nav-en\">A Final Look</span></span>"
  link: "/ch07/a-final-look"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 8: Bước đột phá</span><span class=\"nav-en\">Chapter 8: Breakthrough</span></span>"
  link: "/ch08/chapter-intro"
---

<BiHeading :level="1" anchor="part-3-intro" en="Part III: Refactoring Toward Deeper Insight" vi="Phần III: Tái cấu trúc hướng tới hiểu biết sâu hơn" />

<Parallel>
<template #en>

Part II of this book laid a foundation for maintaining the correspondence between model and implementation. Using a proven set of basic building blocks along with consistent language brings some sanity to the development effort.

</template>
<template #vi>

Phần II của cuốn sách này đã đặt nền tảng để duy trì sự tương ứng giữa model và cài đặt. Sử dụng một bộ khối xây dựng cơ bản đã được kiểm chứng cùng với ngôn ngữ nhất quán mang lại sự rõ ràng cho nỗ lực phát triển.

</template>
</Parallel>

<Parallel>
<template #en>

Of course, the real challenge is to actually find an incisive model, one that captures subtle concerns of the domain experts and can drive a practical design. Ultimately, we hope to develop a model that captures a deep understanding of the domain. This should make the software more in tune with the way the domain experts think and more responsive to the user's needs. This part of the book will clarify that goal, describe the process by which it can be approached, and explain some design principles and patterns to apply to make the design accommodate the needs of the application as well as the developers themselves.

</template>
<template #vi>

Tất nhiên, thách thức thực sự là thực sự tìm ra một model sắc bén — một model nắm bắt được những mối quan tâm tinh tế của các chuyên gia domain và có thể dẫn dắt một thiết kế thực tế. Cuối cùng, chúng ta hy vọng phát triển một model nắm bắt được sự hiểu biết sâu sắc về domain. Điều này sẽ làm cho phần mềm phù hợp hơn với cách các chuyên gia domain suy nghĩ và đáp ứng tốt hơn nhu cầu của người dùng. Phần này của cuốn sách sẽ làm rõ mục tiêu đó, mô tả quy trình có thể tiếp cận nó, và giải thích một số nguyên tắc và pattern thiết kế để áp dụng nhằm làm cho thiết kế đáp ứng nhu cầu của ứng dụng cũng như bản thân các lập trình viên.

</template>
</Parallel>

<Parallel>
<template #en>

Success developing useful models comes down to three points.

</template>
<template #vi>

Thành công trong việc phát triển các model hữu ích đúc kết thành ba điểm.

</template>
</Parallel>

<Parallel>
<template #en>

1. Sophisticated domain models are achievable and worth the trouble.
2. They are seldom developed except through an iterative process of refactoring, including close involvement of the domain experts with developers interested in learning about the domain.
3. They may call for sophisticated design skills to implement and to use effectively.

</template>
<template #vi>

1. Các domain model tinh tế là khả thi và xứng đáng với nỗ lực bỏ ra.
2. Chúng hiếm khi được phát triển trừ khi thông qua một quy trình tái cấu trúc lặp đi lặp lại, bao gồm sự tham gia chặt chẽ của các chuyên gia domain với các lập trình viên muốn tìm hiểu về domain.
3. Chúng có thể đòi hỏi các kỹ năng thiết kế tinh vi để cài đặt và sử dụng hiệu quả.

</template>
</Parallel>

<BiHeading anchor="part-iii-refactoring-toward-deeper-insight-s1" en="Levels of Refactoring" vi="Levels of Refactoring" />

<Parallel>
<template #en>

Refactoring is the redesign of software in ways that do not change its functionality. Rather than making elaborate up-front design decisions, developers take code through a continuous series of small, discrete design changes, each leaving existing functionality unchanged while making the design more flexible or easier to understand. A suite of automated unit tests allows relatively safe experimentation with the code. The process frees the developers from the need to look far ahead.

</template>
<template #vi>

Tái cấu trúc (refactoring) là việc thiết kế lại phần mềm theo những cách không thay đổi chức năng của nó. Thay vì đưa ra các quyết định thiết kế phức tạp từ đầu, các lập trình viên dẫn dắt code qua một loạt thay đổi thiết kế nhỏ, rời rạc liên tiếp — mỗi thay đổi giữ nguyên chức năng hiện có trong khi làm cho thiết kế linh hoạt hơn hoặc dễ hiểu hơn. Một bộ kiểm thử đơn vị tự động cho phép thử nghiệm code một cách tương đối an toàn. Quy trình này giải phóng các lập trình viên khỏi nhu cầu nhìn xa về phía trước.

</template>
</Parallel>

<Parallel>
<template #en>

But nearly all the literature on how to refactor focuses on mechanical changes to the code that make it easier to read or to enhance at a very detailed level. The approach of "refactoring to patterns" 1

</template>
<template #vi>

Nhưng hầu hết các tài liệu về cách tái cấu trúc đều tập trung vào những thay đổi cơ học đối với code để làm cho nó dễ đọc hơn hoặc dễ mở rộng hơn ở mức độ rất chi tiết. Cách tiếp cận "tái cấu trúc theo pattern" <sup>1</sup>

</template>
</Parallel>

<Parallel>
<template #en>

1. Patterns as targets for refactoring were briefly mentioned in Gamma et al. (1995). Joshua Kerievsky has developed refactoring to patterns into a more mature and useful form (Kerievsky 2003).

</template>
<template #vi>

1. Pattern như là mục tiêu cho tái cấu trúc được đề cập ngắn gọn trong Gamma et al. (1995). Joshua Kerievsky đã phát triển tái cấu trúc theo pattern thành một dạng trưởng thành và hữu ích hơn (Kerievsky 2003).

</template>
</Parallel>

<Parallel>
<template #en>

can give a higher-level target to the refactoring process when a developer recognizes an opportunity to apply an established design pattern. Still, it is a primarily technical view of the quality of a design.

</template>
<template #vi>

có thể cung cấp mục tiêu cấp cao hơn cho quy trình tái cấu trúc khi một lập trình viên nhận ra cơ hội áp dụng một design pattern đã được thiết lập. Tuy nhiên, đây vẫn chủ yếu là cách nhìn kỹ thuật về chất lượng của một thiết kế.

</template>
</Parallel>

<Parallel>
<template #en>

The refactorings that have the greatest impact on the viability of the system are those motivated by new insights into the domain or those that clarify the model's expression through the code. This type of refactoring does not in any way replace the refactorings to design patterns or the micro-refactorings, which should proceed continuously. It superimposes another level: refactoring to a deeper model. Executing a refactoring based on domain insight often involves a series of micro-refactorings, but the motivation is not just the state of the code. Rather, the micro-refactorings provide convenient units of change toward a more insightful model. The goal is that not only can a developer understand what the code does; he or she can also understand why it does what it does and can relate that to the ongoing communication with the domain experts.

</template>
<template #vi>

Những lần tái cấu trúc có tác động lớn nhất đến tính khả thi của hệ thống là những lần được thúc đẩy bởi những hiểu biết mới về domain hoặc những lần làm rõ cách diễn đạt của model qua code. Loại tái cấu trúc này không thay thế bất kỳ cách nào các lần tái cấu trúc theo design pattern hay micro-refactoring — những thứ nên được thực hiện liên tục. Nó chồng thêm một cấp độ khác: tái cấu trúc hướng đến một model sâu hơn. Thực thi một lần tái cấu trúc dựa trên hiểu biết domain thường bao gồm một loạt micro-refactoring, nhưng động lực không chỉ là trạng thái của code. Thay vào đó, các micro-refactoring cung cấp các đơn vị thay đổi tiện lợi hướng đến một model sâu sắc hơn. Mục tiêu là lập trình viên không chỉ hiểu code làm gì; họ cũng có thể hiểu tại sao nó làm điều đó và có thể liên kết điều đó với giao tiếp liên tục với các chuyên gia domain.

</template>
</Parallel>

<Parallel>
<template #en>

The catalog in Refactoring (Fowler 1999) covers most of the micro-refactorings that come up regularly. Each is motivated primarily by some problem that can be observed in the code itself. By contrast, domain models are transformed in such a range of ways as new insights emerge that a comprehensive catalog would be impossible to compile.

</template>
<template #vi>

Danh mục trong cuốn Refactoring (Fowler 1999) bao gồm hầu hết các micro-refactoring thường xuyên xuất hiện. Mỗi cái được thúc đẩy chủ yếu bởi một số vấn đề có thể quan sát thấy trong chính code. Ngược lại, domain model được biến đổi theo nhiều cách đa dạng khi những hiểu biết mới xuất hiện đến mức không thể biên soạn một danh mục toàn diện.

</template>
</Parallel>

<Parallel>
<template #en>

Modeling is as inherently unstructured as any exploration. Refactoring to deeper insight should follow wherever learning and deep thinking lead. Published collections of successful models can be helpful, as discussed in Chapter 11, but we shouldn't get sidetracked trying to reduce domain modeling to a cookbook or a toolkit. Modeling and design call for creativity. The next six chapters will suggest some specific approaches to thinking about improving a domain model, along with the design that brings it to life.

</template>
<template #vi>

Mô hình hóa vốn không có cấu trúc như bất kỳ hoạt động khám phá nào. Tái cấu trúc hướng đến hiểu biết sâu sắc hơn nên đi theo bất cứ nơi nào việc học hỏi và tư duy sâu sắc dẫn đến. Các tập hợp đã xuất bản của các model thành công có thể hữu ích, như được thảo luận trong Chương 11, nhưng chúng ta không nên bị phân tâm khi cố gắng thu gọn mô hình hóa domain thành một cuốn sách hướng dẫn hay bộ công cụ. Mô hình hóa và thiết kế đòi hỏi sự sáng tạo. Sáu chương tiếp theo sẽ đề xuất một số cách tiếp cận cụ thể để suy nghĩ về cải thiện domain model, cùng với thiết kế làm cho nó trở nên sống động.

</template>
</Parallel>

<BiHeading anchor="part-iii-refactoring-toward-deeper-insight-s2" en="Deep Models" vi="Deep Models" />

<Parallel>
<template #en>

The traditional way of explaining object analysis involves identifying nouns and verbs in the requirements documents and using them as the initial objects and methods. This explanation is recognized as an oversimplification that can be useful for teaching object modeling to beginners. The truth is, though, that initial models usually are naive and superficial, based on shallow knowledge.

</template>
<template #vi>

Cách truyền thống để giải thích phân tích đối tượng bao gồm việc xác định danh từ và động từ trong các tài liệu yêu cầu và dùng chúng làm các đối tượng và phương thức ban đầu. Cách giải thích này được công nhận là quá đơn giản hóa, có thể hữu ích để dạy mô hình hóa đối tượng cho người mới bắt đầu. Tuy nhiên, sự thật là các model ban đầu thường ngây thơ và hời hợt, dựa trên kiến thức nông cạn.

</template>
</Parallel>

<Parallel>
<template #en>

For example, I once worked on a shipping application for which my initial idea of an object model involved ships and containers. Ships moved from place to place. Containers were associated and disassociated through load and unload operations. That is an accurate description of some physical shipping activities. It does not turn out to be a very useful model for shipping business software.

</template>
<template #vi>

Ví dụ, tôi đã từng làm việc trên một ứng dụng vận tải mà ý tưởng ban đầu của tôi về một object model liên quan đến tàu thuyền và container. Tàu di chuyển từ nơi này đến nơi khác. Container được gắn kết và tách rời qua các thao tác xếp và dỡ hàng. Đó là một mô tả chính xác về một số hoạt động vận tải vật lý. Nhưng nó hóa ra không phải là một model rất hữu ích cho phần mềm nghiệp vụ vận tải.

</template>
</Parallel>

<Parallel>
<template #en>

Eventually, after months working with shipping experts through many iterations, we evolved a quite different model. It was less obvious to a layperson, but much more relevant to the experts. It was refocused on the business of delivering cargo.

</template>
<template #vi>

Cuối cùng, sau hàng tháng làm việc với các chuyên gia vận tải qua nhiều vòng lặp, chúng tôi đã phát triển một model khá khác. Nó ít hiển nhiên hơn với người ngoài ngành, nhưng liên quan hơn nhiều đến các chuyên gia. Nó được tái tập trung vào nghiệp vụ giao hàng hóa.

</template>
</Parallel>

<Parallel>
<template #en>

The ships were still there, but abstracted in the form of a "vessel voyage," a particular trip scheduled for a ship, train, or other carrier. The ship itself was secondary, and could be substituted at the last minute for maintenance or a slipping schedule, while the vessel voyage went on as planned. The shipping container all but disappeared from the model. It did emerge in a cargo-handling application in a different, very complex form, but in the context of the original application, the container was an operational detail. The physical movement of the cargo took a back seat to the transfers of legal responsibility for that cargo. Less obvious objects, such as the "bill of lading," came to the fore.

</template>
<template #vi>

Các con tàu vẫn còn đó, nhưng được trừu tượng hóa dưới dạng một "vessel voyage" (chuyến đi tàu) — một chuyến đi cụ thể được lên lịch cho một con tàu, tàu hỏa hay phương tiện vận chuyển khác. Chính con tàu trở nên thứ yếu và có thể được thay thế vào phút chót do bảo trì hay chậm lịch, trong khi vessel voyage vẫn diễn ra như đã lên kế hoạch. Container vận chuyển hầu như biến mất khỏi model. Nó xuất hiện trong một ứng dụng xử lý hàng hóa ở dạng khác, rất phức tạp, nhưng trong ngữ cảnh của ứng dụng ban đầu, container chỉ là một chi tiết vận hành. Sự di chuyển vật lý của hàng hóa nhường chỗ cho việc chuyển giao trách nhiệm pháp lý đối với hàng hóa đó. Những đối tượng ít hiển nhiên hơn, như "vận đơn (bill of lading)", nổi lên hàng đầu.

</template>
</Parallel>

<Parallel>
<template #en>

Whenever new object modelers showed up on the project, what was their first suggestion? The missing classes: ship and container. They were smart people. They just hadn't gone through the processes of discovery.

</template>
<template #vi>

Mỗi khi những người mô hình hóa đối tượng mới xuất hiện trong dự án, đề xuất đầu tiên của họ là gì? Các lớp còn thiếu: tàu và container. Họ là những người thông minh. Họ chỉ chưa trải qua quá trình khám phá.

</template>
</Parallel>

<Parallel>
<template #en>

A deep model provides a lucid expression of the primary concerns of the domain experts and their most relevant knowledge while it sloughs off the superficial aspects of the domain. This definition doesn't mention abstraction. A deep model usually has abstract elements, but it may well have concrete elements where those cut to the heart of the problem.

</template>
<template #vi>

Một model sâu cung cấp cách diễn đạt rõ ràng về những mối quan tâm chính của các chuyên gia domain và tri thức liên quan nhất của họ, trong khi loại bỏ các khía cạnh hời hợt của domain. Định nghĩa này không đề cập đến sự trừu tượng. Một model sâu thường có các phần tử trừu tượng, nhưng cũng có thể có các phần tử cụ thể khi những phần tử đó đi vào cốt lõi của vấn đề.

</template>
</Parallel>

<Parallel>
<template #en>

Versatility, simplicity, and explanatory power come from a model that is truly in tune with the domain. One feature such models almost always have is a simple, though possibly abstract, language that the business experts like to use.

</template>
<template #vi>

Tính linh hoạt, đơn giản và sức mạnh giải thích đến từ một model thực sự phù hợp với domain. Một đặc điểm mà các model như vậy hầu như luôn có là một ngôn ngữ đơn giản, dù có thể trừu tượng, mà các chuyên gia nghiệp vụ thích sử dụng.

</template>
</Parallel>

<BiHeading anchor="part-iii-refactoring-toward-deeper-insight-s3" en="Deep Model/Supple Design" vi="Deep Model/Supple Design" />

<Parallel>
<template #en>

In a process of constant refactoring, the design itself needs to support change. Chapter 10 looks at ways to make a design easy to work with, both for those changing it and for those integrating it with other parts of the system.

</template>
<template #vi>

Trong một quy trình tái cấu trúc liên tục, bản thân thiết kế cũng cần hỗ trợ thay đổi. Chương 10 xem xét các cách làm cho một thiết kế dễ làm việc hơn, cả cho những người thay đổi nó lẫn những người tích hợp nó với các phần khác của hệ thống.

</template>
</Parallel>

<Parallel>
<template #en>

Certain characteristics of a design make it easier to change and use. They are not complicated, but they are challenging. "Supple design" and ways to approach it are the subjects of Chapter 10.

</template>
<template #vi>

Một số đặc điểm nhất định của thiết kế làm cho nó dễ thay đổi và sử dụng hơn. Chúng không phức tạp, nhưng đòi hỏi. "Thiết kế mềm dẻo (supple design)" và các cách tiếp cận nó là chủ đề của Chương 10.

</template>
</Parallel>

<Parallel>
<template #en>

One bit of luck is that the very act of transforming the model and code again and again-if each change reflects new understandingcan bring about flexibility at just the points where change is most needed, along with easy ways of doing the common things. A wellworn glove becomes supple at the points where the fingers bend, while other parts are stiff and protective. So although there is a lot of trial and error involved in this approach to modeling and design, the changes can actually become easier to make, and the repeated changes actually move us toward a supple design.

</template>
<template #vi>

Một điều may mắn là chính hành động biến đổi model và code hết lần này đến lần khác — nếu mỗi thay đổi phản ánh hiểu biết mới — có thể mang lại sự linh hoạt đúng ở những điểm cần thay đổi nhất, cùng với những cách đơn giản để làm những việc thông thường. Một chiếc găng tay đã qua sử dụng trở nên mềm dẻo tại các điểm ngón tay uốn cong, trong khi các phần khác cứng và bảo vệ. Vì vậy mặc dù có rất nhiều thử và sai trong cách tiếp cận mô hình hóa và thiết kế này, các thay đổi thực sự có thể trở nên dễ thực hiện hơn, và những thay đổi lặp đi lặp lại thực sự đưa chúng ta hướng đến một thiết kế mềm dẻo.

</template>
</Parallel>

<Parallel>
<template #en>

In addition to facilitating change, a supple design contributes to the refinement of the model itself. A MODEL-DRIVEN DESIGN stands on two legs. A deep model makes possible an expressive design. At the same time, a design can actually feed insight into the model discovery process when it has the flexibility to let a developer experiment and the clarity to show a developer what is happening. This half of the feedback loop is essential, because the model we are looking for is not just a nice set of ideas: it is the foundation of the system.

</template>
<template #vi>

Ngoài việc tạo điều kiện cho sự thay đổi, một thiết kế mềm dẻo đóng góp vào việc tinh chỉnh chính model. MODEL-DRIVEN DESIGN đứng trên hai chân. Một model sâu cho phép một thiết kế có tính biểu đạt. Đồng thời, một thiết kế thực sự có thể nuôi dưỡng hiểu biết vào quá trình khám phá model khi nó có đủ linh hoạt để lập trình viên thử nghiệm và đủ rõ ràng để cho thấy điều gì đang xảy ra. Nửa vòng phản hồi này là thiết yếu, vì model chúng ta đang tìm kiếm không chỉ là một tập hợp ý tưởng hay: đó là nền tảng của hệ thống.

</template>
</Parallel>

<BiHeading anchor="part-iii-refactoring-toward-deeper-insight-s4" en="The Discovery Process" vi="The Discovery Process" />

<Parallel>
<template #en>

To create a design really fitted to the problem at hand, you must first have a model that captures the central relevant concepts of the domain. Actively searching for these concepts and bringing them into the design is the subject of Chapter 9, "Making Implicit Concepts Explicit."

</template>
<template #vi>

Để tạo ra một thiết kế thực sự phù hợp với bài toán đang có, trước tiên bạn phải có một model nắm bắt được các khái niệm liên quan trung tâm của domain. Chủ động tìm kiếm các khái niệm này và đưa chúng vào thiết kế là chủ đề của Chương 9, "Biểu hiện hóa các khái niệm ngầm."

</template>
</Parallel>

<Parallel>
<template #en>

Because of the close relationship between model and design, the modeling process comes to a halt when the code is hard to refactor. Chapter 10, "Supple Design," discusses how to write software for software developers, not least yourself, so that it is productive to extend and change. This effort goes hand in hand with further refinements to the model. It often entails more advanced design techniques and more rigor in model definitions.

</template>
<template #vi>

Vì mối quan hệ chặt chẽ giữa model và thiết kế, quy trình mô hình hóa đình trệ khi code khó tái cấu trúc. Chương 10, "Thiết kế mềm dẻo," thảo luận về cách viết phần mềm cho các lập trình viên phần mềm, đặc biệt là cho chính bạn, để có thể mở rộng và thay đổi một cách hiệu quả. Nỗ lực này đi đôi với việc tinh chỉnh thêm model. Nó thường đòi hỏi các kỹ thuật thiết kế nâng cao hơn và định nghĩa model chặt chẽ hơn.

</template>
</Parallel>

<Parallel>
<template #en>

You will usually depend on creativity and trial and error to find good ways to model the concepts you discover, but sometimes someone has laid down a pattern you can follow. Chapters 11 and 12 discuss the application of "analysis patterns" and "design patterns." Such patterns are not ready-made solutions, but they feed your knowledge crunching process and narrow your search.

</template>
<template #vi>

Bạn thường sẽ phụ thuộc vào sự sáng tạo và thử nghiệm sai để tìm cách tốt để mô hình hóa các khái niệm bạn khám phá, nhưng đôi khi ai đó đã đặt ra một pattern bạn có thể theo. Chương 11 và 12 thảo luận về việc áp dụng "analysis pattern" và "design pattern." Những pattern như vậy không phải là giải pháp sẵn có, nhưng chúng nuôi dưỡng quá trình chắt lọc tri thức của bạn và thu hẹp tìm kiếm.

</template>
</Parallel>

<Parallel>
<template #en>

But I'll start Part III with the most exciting event in domaindriven design. Sometimes, when the stage is set with a MODELDRIVEN DESIGN and explicit concepts, you have a breakthrough. An opportunity opens up to transform your software into something more expressive and versatile than you expected. This can mean new features or it can just mean the replacement of a big chunk of rigid code with a simple, flexible expression of a deeper model. Although such breakthroughs don't come along every day, they are so valuable that when they do happen, the opportunity needs to be recognized and grasped.

</template>
<template #vi>

Nhưng tôi sẽ bắt đầu Phần III với sự kiện thú vị nhất trong domain-driven design. Đôi khi, khi sân khấu được dựng lên với một MODEL-DRIVEN DESIGN và các khái niệm tường minh, bạn có một bước đột phá. Một cơ hội mở ra để biến phần mềm của bạn thành thứ gì đó biểu đạt và linh hoạt hơn bạn mong đợi. Điều này có thể có nghĩa là các tính năng mới hoặc chỉ có nghĩa là thay thế một đoạn code cứng nhắc lớn bằng một biểu đạt đơn giản, linh hoạt của một model sâu hơn. Mặc dù những bước đột phá như vậy không đến hàng ngày, chúng rất có giá trị đến mức khi chúng xảy ra, cơ hội cần được nhận ra và nắm bắt.

</template>
</Parallel>

<Parallel>
<template #en>

Chapter 8 tells the true story of a project on which a process of refactoring toward deeper insight led to a breakthrough. This experience is not something you can plan for. Nonetheless, it provides a good context for thinking about domain refactoring.

</template>
<template #vi>

Chương 8 kể câu chuyện có thật của một dự án mà quá trình tái cấu trúc hướng đến hiểu biết sâu sắc hơn đã dẫn đến một bước đột phá. Kinh nghiệm này không phải là thứ bạn có thể lên kế hoạch trước. Tuy nhiên, nó cung cấp một ngữ cảnh tốt để suy nghĩ về việc tái cấu trúc domain.

</template>
</Parallel>
