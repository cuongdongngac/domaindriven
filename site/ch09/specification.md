---
title: "SPECIFICATION"
description: "Specification — đặc tả"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Quy trình là đối tượng miền</span><span class=\"nav-en\">Processes as Domain Objects</span></span>"
  link: "/ch09/processes-as-domain-objects"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Áp dụng và cài đặt Specification</span><span class=\"nav-en\">Applying and Implementing SPECIFICATION</span></span>"
  link: "/ch09/applying-and-implementing-specification"
---

<BiHeading anchor="specification" en="SPECIFICATION" vi="Specification — đặc tả" />

<img class="fig-inline" src="/figs/ch09/misc-038.png" alt="illustration" />

<Parallel>
<template #en>

In all kinds of applications, Boolean test methods appear that are really parts of little rules. As long as they are simple, we handle them with testing methods, such as anIterator.hasNext() or anInvoice.isOverdue(). In an Invoice class, the code in isOverdue() is an algorithm that evaluates a rule. For example,

</template>
<template #vi>

Trong mọi loại ứng dụng, các phương thức kiểm tra Boolean xuất hiện thực chất là các mảnh nhỏ của quy tắc. Khi chúng còn đơn giản, ta xử lý bằng các phương thức kiểm tra như anIterator.hasNext() hay anInvoice.isOverdue(). Trong lớp Invoice, code trong isOverdue() là một thuật toán đánh giá một quy tắc. Ví dụ:

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
public boolean isOverdue() {
    Date currentDate = new Date();
    return currentDate.after(dueDate);
}
```

<Parallel>
<template #en>

But not all rules are so simple. On the same Invoice class, another rule, anInvoice.isDelinquent() would presumably start with testing if the Invoice is overdue, but that would just be the beginning. A policy on grace periods could depend on the status of the customer's account. Some delinquent invoices will be ready for a second notice, while others will be ready to be sent to a collection agency. The payment history of the customer, company policy on different product lines . . . the clarity of Invoice as a request for payment will soon be lost in the sheer mass of rule evaluation code. The Invoice will also develop all sorts of dependencies on domain classes and subsystems that do not support that basic meaning.

</template>
<template #vi>

Nhưng không phải tất cả các quy tắc đều đơn giản như vậy. Trên cùng lớp Invoice, một quy tắc khác, anInvoice.isDelinquent() có thể bắt đầu bằng việc kiểm tra xem Invoice có quá hạn không, nhưng đó chỉ là điểm khởi đầu. Chính sách về thời hạn ân hạn có thể phụ thuộc vào trạng thái tài khoản của khách hàng. Một số hóa đơn quá hạn sẽ sẵn sàng cho thông báo lần hai, trong khi một số khác sẽ sẵn sàng gửi đến cơ quan thu nợ. Lịch sử thanh toán của khách hàng, chính sách công ty đối với các dòng sản phẩm khác nhau... sự rõ ràng của Invoice như một yêu cầu thanh toán sẽ sớm bị mất đi trong khối lượng khổng lồ của code đánh giá quy tắc. Invoice cũng sẽ phát triển đủ loại phụ thuộc vào các lớp domain và hệ thống con không hỗ trợ ý nghĩa cơ bản đó.

</template>
</Parallel>

<Parallel>
<template #en>

At this point, in an attempt to save the Invoice class, a developer will often refactor the rule evaluation code into the application layer (in this case, a bill collection application). Now the rules have been separated from the domain layer altogether, leaving behind a dead data object that does not express the rules inherent in the business model. These rules need to stay in the domain layer, but they don't fit into the object being evaluated (the Invoice in this case). Not only that, but evaluating methods swell with conditional code, which make the rule hard to read.

</template>
<template #vi>

Lúc này, trong nỗ lực cứu lớp Invoice, nhà phát triển thường tái cấu trúc code đánh giá quy tắc lên tầng ứng dụng (trong trường hợp này là ứng dụng thu tiền hóa đơn). Giờ đây các quy tắc đã bị tách hoàn toàn khỏi tầng domain, để lại một đối tượng dữ liệu chết không biểu đạt các quy tắc vốn có trong business model. Những quy tắc này cần ở lại trong tầng domain, nhưng chúng không phù hợp với đối tượng đang được đánh giá (Invoice trong trường hợp này). Không chỉ vậy, các phương thức đánh giá còn phình to với code điều kiện, khiến quy tắc khó đọc.

</template>
</Parallel>

<Parallel>
<template #en>

Developers working in the logic-programming paradigm would handle this situation differently. Such rules would be expressed as predicates. Predicates are functions that evaluate to "true" or "false"

</template>
<template #vi>

Các nhà phát triển làm việc theo paradigm lập trình logic sẽ xử lý tình huống này khác đi. Các quy tắc như vậy sẽ được biểu đạt dưới dạng vị từ (predicate). Vị từ là các hàm có giá trị "true" hoặc "false"

</template>
</Parallel>

<Parallel>
<template #en>

and can be combined using operators such as "AND" and "OR" to express more complex rules. With predicates, we could declare rules explicitly and use them with the Invoice. If only we were in the logic paradigm.

</template>
<template #vi>

và có thể kết hợp bằng các toán tử như "AND" và "OR" để biểu đạt các quy tắc phức tạp hơn. Với vị từ, ta có thể khai báo các quy tắc một cách tường minh và sử dụng chúng với Invoice. Giá mà ta đang ở trong paradigm logic.

</template>
</Parallel>

<Parallel>
<template #en>

Seeing this, people have made attempts at implementing logical rules in terms of objects. Some such attempts were very sophisticated, others naive. Some were ambitious, others modest. Some turned out valuable, some were tossed aside as failed experiments. A few attempts were allowed to derail their projects. One thing is clear: As appealing as the idea is, full implementation of logic in objects is a major undertaking. (After all, logic programming is a whole modeling and design paradigm in its own right.)

</template>
<template #vi>

Nhận thấy điều này, người ta đã cố gắng cài đặt các quy tắc logic bằng đối tượng. Một số nỗ lực như vậy rất tinh vi, số khác ngây thơ. Một số tham vọng, số khác khiêm tốn. Một số hóa ra có giá trị, một số bị bỏ xó như thí nghiệm thất bại. Một vài nỗ lực đã được phép làm trật bánh dự án của mình. Có một điều rõ ràng: Dù ý tưởng hấp dẫn đến đâu, việc cài đặt đầy đủ logic trong đối tượng là một công trình lớn. (Dù sao lập trình logic cũng là một paradigm mô hình hóa và thiết kế hoàn chỉnh theo đúng nghĩa của nó.)

</template>
</Parallel>

<Parallel>
<template #en>

Business rules often do not fit the responsibility of any of the obvious ENTITIES or VALUE OBJECTS, and their variety and combinations can overwhelm the basic meaning of the domain object. But moving the rules out of the domain layer is even worse, since the domain code no longer expresses the model.

</template>
<template #vi>

Các quy tắc nghiệp vụ thường không phù hợp với trách nhiệm của bất kỳ ENTITY hay VALUE OBJECT rõ ràng nào, và sự đa dạng cùng tổ hợp của chúng có thể áp đảo ý nghĩa cơ bản của đối tượng domain. Nhưng đưa các quy tắc ra khỏi tầng domain còn tệ hơn, vì khi đó code domain không còn biểu đạt model nữa.

</template>
</Parallel>

<Parallel>
<template #en>

Logic programming provides the concept of separate, combinable, rule objects called "predicates," but full implementation of this concept with objects is cumbersome. It is also so general that it doesn't communicate intent as much as more specialized designs.

</template>
<template #vi>

Lập trình logic cung cấp khái niệm các đối tượng quy tắc tách rời, có thể kết hợp được gọi là "vị từ", nhưng việc cài đặt đầy đủ khái niệm này với đối tượng rất cồng kềnh. Nó cũng quá chung chung đến mức không truyền đạt ý định nhiều bằng các thiết kế chuyên biệt hơn.

</template>
</Parallel>

<Parallel>
<template #en>

Fortunately, we don't really need to fully implement logic programming to get a large benefit. Most of our rules fall into a few special cases. We can borrow the concept of predicates and create specialized objects that evaluate to a Boolean. Those testing methods that get out of hand will neatly expand into objects of their own. They are little truth tests that can be factored out into a separate VALUE OBJECT. This new object can evaluate another object to see if the predicate is true for that object.

</template>
<template #vi>

May mắn thay, ta không thực sự cần cài đặt đầy đủ lập trình logic để đạt được lợi ích lớn. Hầu hết các quy tắc của ta rơi vào một vài trường hợp đặc biệt. Ta có thể mượn khái niệm vị từ và tạo ra các đối tượng chuyên biệt có giá trị Boolean. Những phương thức kiểm tra vượt tầm kiểm soát đó sẽ gọn gàng mở rộng thành các đối tượng riêng. Chúng là những bài kiểm tra sự thật nhỏ có thể được tách ra thành một VALUE OBJECT riêng. Đối tượng mới này có thể đánh giá một đối tượng khác để xem liệu vị từ có đúng với đối tượng đó không.

</template>
</Parallel>

<Parallel>
<template #en>

To put it another way, the new object is a specification. A SPECIFICATION states a constraint on the state of another object, which may or may not be present. It has multiple uses, but one that conveys the most basic concept is that a SPECIFICATION can test any object to see if it satisfies the specified criteria.

</template>
<template #vi>

Nói cách khác, đối tượng mới là một đặc tả. Một SPECIFICATION phát biểu một ràng buộc trên trạng thái của một đối tượng khác, có thể hiện hữu hoặc không. Nó có nhiều cách dùng, nhưng cái truyền đạt khái niệm cơ bản nhất là SPECIFICATION có thể kiểm tra bất kỳ đối tượng nào để xem liệu nó có thỏa mãn các tiêu chí được chỉ định hay không.

</template>
</Parallel>

<Parallel>
<template #en>

Figure 9.13 A more elaborate delinquency rule factored out as a SPECIFICATION

</template>
<template #vi>

Hình 9.13 Một quy tắc quá hạn thanh toán phức tạp hơn được tách ra thành một SPECIFICATION

</template>
</Parallel>

<Parallel>
<template #en>

**Therefore:**

</template>
<template #vi>

**Do đó:**

</template>
</Parallel>

<Parallel>
<template #en>

Create explicit predicate-like VALUE OBJECTS for specialized purposes. A SPECIFICATION is a predicate that determines if an object does or does not satisfy some criteria.

</template>
<template #vi>

Tạo ra các VALUE OBJECT giống vị từ tường minh cho các mục đích chuyên biệt. Một SPECIFICATION là một vị từ xác định xem một đối tượng có thỏa mãn một số tiêu chí hay không.

</template>
</Parallel>

<Parallel>
<template #en>

Many SPECIFICATIONS are simple, special-purpose tests, as in the delinquent invoice example. In cases where the rules are complex, the concept can be extended to allow simple specifications to be combined, just as predicates are combined with logical operators. (This technique will be discussed in the next chapter.) The fundamental pattern stays the same and provides a path from the simpler to more complex models.

</template>
<template #vi>

Nhiều SPECIFICATION là các bài kiểm tra đơn giản, chuyên dụng, như trong ví dụ về hóa đơn quá hạn. Trong trường hợp các quy tắc phức tạp, khái niệm có thể được mở rộng để cho phép các specification đơn giản được kết hợp, giống như các vị từ được kết hợp với các toán tử logic. (Kỹ thuật này sẽ được thảo luận trong chương tiếp theo.) Pattern cơ bản vẫn không thay đổi và cung cấp con đường từ các model đơn giản đến phức tạp hơn.

</template>
</Parallel>

<Parallel>
<template #en>

The case of the delinquent invoice can be modeled using a SPECIFICATION that states what it means to be delinquent and that can evaluate any Invoice and make the determination.

</template>
<template #vi>

Trường hợp hóa đơn quá hạn có thể được mô hình hóa bằng một SPECIFICATION phát biểu ý nghĩa của việc quá hạn và có thể đánh giá bất kỳ Invoice nào để đưa ra kết luận.

</template>
</Parallel>

<Parallel>
<template #en>

The SPECIFICATION keeps the rule in the domain layer. Because the rule is a full-fledged object, the design can be a more explicit reflection of the model. A FACTORY can configure a SPECIFICATION using information from other sources, such as the customer's account or the corporate policy database. Providing direct access to these sources from the Invoice would couple the objects in a way that does not relate to the request for payment (the basic responsibility of Invoice). In this case, the Delinquent Invoice Specification was to be created, used to evaluate some Invoices, and then discarded, so a specific evaluation date was built right in-a nice simplification. A SPECIFICATION can be given the information it will need to do its job in a simple, straightforward way.

</template>
<template #vi>

SPECIFICATION giữ quy tắc trong tầng domain. Vì quy tắc là một đối tượng đầy đủ, thiết kế có thể phản ánh rõ ràng hơn với model. Một FACTORY có thể cấu hình SPECIFICATION bằng thông tin từ các nguồn khác, như tài khoản khách hàng hay cơ sở dữ liệu chính sách công ty. Cung cấp quyền truy cập trực tiếp vào các nguồn này từ Invoice sẽ gắn kết các đối tượng theo cách không liên quan đến yêu cầu thanh toán (trách nhiệm cơ bản của Invoice). Trong trường hợp này, Delinquent Invoice Specification được tạo ra, dùng để đánh giá một số Invoice, rồi bỏ đi, do đó một ngày đánh giá cụ thể được đưa vào ngay — đơn giản hóa gọn gàng. Một SPECIFICATION có thể được cung cấp thông tin cần để làm việc theo cách đơn giản, trực tiếp.

</template>
</Parallel>

<Parallel>
<template #en>

The basic concept of SPECIFICATION is very simple and helps us think about a domain modeling problem. But a MODEL-DRIVEN DESIGN requires an effective implementation that also expresses the concept. To pull that off requires digging a little deeper into how the pattern will be applied. A domain pattern is not just a neat idea for a UML diagram; it is a solution to a programming problem that retains a MODEL-DRIVEN DESIGN.

</template>
<template #vi>

Khái niệm cơ bản của SPECIFICATION rất đơn giản và giúp ta suy nghĩ về một vấn đề mô hình hóa domain. Nhưng thiết kế hướng mô hình đòi hỏi một cài đặt hiệu quả cũng biểu đạt được khái niệm đó. Để làm được điều đó đòi hỏi đào sâu hơn một chút về cách áp dụng pattern. Một domain pattern không chỉ là ý tưởng gọn gàng cho sơ đồ UML; nó là giải pháp cho một vấn đề lập trình mà vẫn giữ được thiết kế hướng mô hình.

</template>
</Parallel>

<Parallel>
<template #en>

When you apply a pattern appropriately, you can tap into a whole body of thought about how to approach a class of domain modeling problem, and you can benefit from years of experience in finding effective implementations. There is a lot of detail in the discussion of SPECIFICATION that follows: many options for features and approaches to implementation. A pattern is not a cookbook. It lets you start from a base of experience to develop your solution, and it gives you some language to talk about what you are doing.

</template>
<template #vi>

Khi bạn áp dụng một pattern đúng cách, bạn có thể khai thác toàn bộ cơ thể tư duy về cách tiếp cận một lớp bài toán mô hình hóa domain, và bạn có thể hưởng lợi từ nhiều năm kinh nghiệm trong việc tìm kiếm cài đặt hiệu quả. Có rất nhiều chi tiết trong phần thảo luận về SPECIFICATION tiếp theo: nhiều lựa chọn về tính năng và cách tiếp cận cài đặt. Một pattern không phải là sách nấu ăn. Nó cho phép bạn bắt đầu từ nền tảng kinh nghiệm để phát triển giải pháp, và nó cho bạn một số ngôn ngữ để nói về những gì bạn đang làm.

</template>
</Parallel>

<Parallel>
<template #en>

You may want to skim the key concepts when first reading. Later, when you run into the situation, you can come back and draw on the experience captured in the detailed discussion. Then you can go and figure out a solution to your problem.

</template>
<template #vi>

Bạn có thể muốn đọc lướt các khái niệm chính khi đọc lần đầu. Sau này, khi gặp phải tình huống đó, bạn có thể quay lại và rút ra từ kinh nghiệm được ghi lại trong phần thảo luận chi tiết. Rồi bạn có thể tìm ra giải pháp cho vấn đề của mình.

</template>
</Parallel>

