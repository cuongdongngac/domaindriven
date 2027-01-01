---
title: "Applying and Implementing SPECIFICATION"
description: "Áp dụng và cài đặt Specification"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Specification — đặc tả</span><span class=\"nav-en\">SPECIFICATION</span></span>"
  link: "/ch09/specification"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 10: Thiết kế mềm dẻo (supple design)</span><span class=\"nav-en\">Chapter 10: Supple Design</span></span>"
  link: "/ch10/chapter-intro"
---

<BiHeading anchor="applying-and-implementing-specification" en="Applying and Implementing SPECIFICATION" vi="Áp dụng và cài đặt Specification" />

<Parallel>
<template #en>

Much of the value of SPECIFICATION is that it unifies application functionality that may seem quite different. We might need to specify the state of an object for one or more of these three purposes.

</template>
<template #vi>

Phần lớn giá trị của SPECIFICATION nằm ở chỗ nó hợp nhất những chức năng ứng dụng vốn trông khá khác nhau. Ta có thể cần đặc tả trạng thái của một object vì một hoặc nhiều trong ba mục đích sau.

</template>
</Parallel>

<Parallel>
<template #en>

1. To validate an object to see if it fulfills some need or is ready for some purpose
2. To select an object from a collection (as in the case of querying for overdue invoices)
3. To specify the creation of a new object to fit some need

</template>
<template #vi>

1. Kiểm tra hợp lệ một object để xem nó đáp ứng đủ nhu cầu nào đó hoặc đã sẵn sàng cho mục đích nào đó
2. Chọn object từ một tập hợp (như truy vấn các hóa đơn quá hạn)
3. Đặc tả việc tạo một object mới cho vừa một nhu cầu nào đó

</template>
</Parallel>

<Parallel>
<template #en>

These three uses-validation, selection, and building to orderare the same on a conceptual level. Without a pattern such as SPECIFICATION, the same rule may show up in different guises, and possibly contradictory forms. The conceptual unity can be lost. Applying the SPECIFICATION pattern allows a consistent model to be used, even when the implementation may have to diverge.

</template>
<template #vi>

Ba cách dùng này — kiểm tra hợp lệ (validation), truy vấn chọn (selection) và tạo theo đơn đặt hàng (building to order) — là như nhau ở mức khái niệm. Nếu không có một pattern như SPECIFICATION, cùng một quy tắc có thể xuất hiện dưới nhiều bộ mặt khác nhau, thậm chí mâu thuẫn nhau, và sự thống nhất về khái niệm có thể bị mất. Áp dụng pattern SPECIFICATION cho phép dùng một model nhất quán, ngay cả khi phần cài đặt buộc phải phân kỳ.

</template>
</Parallel>

<BiHeading anchor="applying-and-implementing-specification-s1" en="Validation" vi="Kiểm tra hợp lệ" />

<Parallel>
<template #en>

The simplest use of a SPECIFICATION is validation, and it is the use that demonstrates the concept most straightforwardly.

</template>
<template #vi>

Cách dùng đơn giản nhất của SPECIFICATION là kiểm tra hợp lệ, và cũng là cách trình bày khái niệm một cách thẳng nhất.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch09/misc-041.png" alt="illustration" />

<Parallel>
<template #en>

Now, suppose we need to display a red flag whenever a salesperson brings up a customer with delinquent bills. We just have to write a method in a client class, something like this.

</template>
<template #vi>

Giờ hãy giả sử ta cần hiển thị một cờ đỏ mỗi khi nhân viên bán hàng mở hồ sơ một khách hàng có hóa đơn quá hạn thanh toán. Ta chỉ cần viết một method trong một class client, đại loại như sau.

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
public boolean accountIsDelinquent(Customer customer) {
    Date today = new Date();
    Specification delinquentSpec = new DelinquentInvoiceSpecification(today);
    Iterator it = customer.getInvoices().iterator();
```

<CodeCaption en="Code" vi="Mã lệnh" />

```
while (it.hasNext()) {
    Invoice candidate = (Invoice) it.next();
    if (delinquentSpec.isSatisfiedBy(candidate)) return true;
}

return false;
}
```

<BiHeading anchor="applying-and-implementing-specification-s2" en="Selection (or Querying)" vi="Truy vấn chọn (selection)" />

<Parallel>
<template #en>

Validation tests an individual object to see if it meets some criteria, presumably so that the client can act on the conclusion. Another common need is to select a subset of a collection of objects based on some criteria. The same concept of SPECIFICATION can be applied here, but implementation issues are different.

</template>
<template #vi>

Kiểm tra hợp lệ xét một object riêng lẻ xem nó có đáp ứng tiêu chí nào đó hay không, phần nhiều là để client có thể hành động theo kết luận đó. Một nhu cầu thường gặp khác là chọn một tập con từ một tập hợp các object dựa trên tiêu chí nào đó. Cùng khái niệm SPECIFICATION đó áp dụng được ở đây, nhưng các vấn đề cài đặt thì khác.

</template>
</Parallel>

<Parallel>
<template #en>

Suppose there was an application requirement to list all customers with delinquent Invoices. In theory, the Delinquent Invoice Specification that we defined before will still serve, but in practice its implementation would probably have to change. To demonstrate that the concept is the same, let's assume first that the number of Invoices is small, maybe already in memory. In this case, the straightforward implementation developed for validation still serves. The Invoice Repository could have a generalized method to select Invoices based

</template>
<template #vi>

Giả sử ứng dụng có yêu cầu liệt kê mọi khách hàng có Invoice quá hạn. Về lý thuyết, Delinquent Invoice Specification ta đã định nghĩa trước đó vẫn dùng được, nhưng trên thực tế cài đặt của nó nhiều khả năng phải đổi. Để cho thấy khái niệm vẫn thế, trước hết hãy giả sử số lượng Invoice là nhỏ, có thể đã nằm sẵn trong bộ nhớ. Khi đó, cài đặt thẳng đang có cho kiểm tra hợp lệ vẫn phục vụ tốt. Invoice Repository có thể có một method tổng quát để chọn các Invoice dựa

</template>
</Parallel>

<Parallel>
<template #en>

on a SPECIFICATION:

</template>
<template #vi>

trên một SPECIFICATION:

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
public Set selectSatisfying(InvoiceSpecification spec) {
    Set results = new HashSet();
    Iterator it = invoices.iterator();
    while (it.hasNext()) {
        Invoice candidate = (Invoice) it.next();
        if (spec.isSatisfiedBy(candidate)) results.add(candidate);
    }
return results;
}
```

<Parallel>
<template #en>

So a client could obtain a collection of all delinquent Invoices with a single code statement:

</template>
<template #vi>

Như vậy client chỉ cần một câu lệnh code duy nhất để lấy tập hợp toàn bộ các Invoice quá hạn:

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
Set delinquentInvoices = invoiceRepository.selectSatisfying( new DelinquentInvoiceSpecification(currentDate));
```

<Parallel>
<template #en>

<FigRef figs="9.15">Figure 9.15</FigRef> The interaction between REPOSITORY and SPECIFICATION

</template>
<template #vi>

<FigRef figs="9.15">Hình 9.15</FigRef> Sự tương tác giữa REPOSITORY và SPECIFICATION

</template>
</Parallel>

<Parallel>
<template #en>

That line of code establishes the concept behind the operation. Of course, the Invoice objects probably aren't in memory. There may be thousands of them. In a typical business system, the data is probably in a relational database. And, as pointed out in earlier chapters, the model focus tends to get lost at these intersections with other technologies.

</template>
<template #vi>

Dòng code đó diễn tả trọn khái niệm đứng sau thao tác. Tất nhiên, các object Invoice nhiều khả năng không nằm trong bộ nhớ; có thể có tới hàng nghìn chúng. Trong một hệ thống nghiệp vụ điển hình, dữ liệu thường nằm trong một cơ sở dữ liệu quan hệ. Và, như các chương trước đã chỉ ra, tiêu điểm vào model hay bị lạc đúng ở những giao điểm với các công nghệ khác này.

</template>
</Parallel>

<Parallel>
<template #en>

Relational databases have powerful search capabilities. How can we take advantage of that power to solve this problem efficiently while retaining the model of a SPECIFICATION? MODEL-DRIVEN DESIGN demands that the model stay in lockstep with the implementation, but it allows freedom to choose any implementation that faithfully captures the meaning of the model. Lucky for us, SQL is a very natural way to write SPECIFICATIONS.

</template>
<template #vi>

Cơ sở dữ liệu quan hệ có năng lực tìm kiếm mạnh mẽ. Làm thế nào tận dụng sức mạnh đó để giải bài toán hiệu quả mà vẫn giữ được model của một SPECIFICATION? Thiết kế hướng mô hình (model-driven design) đòi hỏi model giữ đồng bộ từng bước với cài đặt, nhưng cho phép tự do chọn bất kỳ cài đặt nào trung thành ghi nhận ý nghĩa của model. May thay, SQL là một cách rất tự nhiên để viết các SPECIFICATION.

</template>
</Parallel>

<Parallel>
<template #en>

Here is a simple example, in which the query is encapsulated in the same class as the validation rule. A single method is added to the Invoice Specification and is implemented in the Delinquent Invoice Specification subclass:

</template>
<template #vi>

Đây là một ví dụ đơn giản, trong đó câu truy vấn được đóng gói vào đúng class chứa quy tắc kiểm tra hợp lệ. Một method duy nhất được thêm vào Invoice Specification và được cài đặt trong subclass Delinquent Invoice Specification:

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
public String asSQL() {
    return "SELECT * FROM INVOICE, CUSTOMER" + " WHERE INVOICE.CUST_ID = CUSTOMER.ID" + " AND INVOICE.DUE_DATE + CUSTOMER.GRACE_PERIOD" + " < " + SQLUtility.dateAsSQL(currentDate);
}
```

<figure id="fig-9-15" data-figs="9.15">
  <img src="/figs/ch09/fig-9-15.png" alt="Fig. 9.15" />
  <figcaption><strong>Fig. 9.15</strong> The interaction between REPOSITORY and SPECIFICATION<br><strong>Hình 9.15</strong> Sự tương tác giữa REPOSITORY và SPECIFICATION</figcaption>
</figure>

<Parallel>
<template #en>

SPECIFICATIONS mesh smoothly with REPOSITORIES, which are the building-block mechanisms for providing query access to domain objects and encapsulating the interface to the database (see <FigRef figs="9.15">Figure 9.15</FigRef>).

</template>
<template #vi>

SPECIFICATION ăn khớp mượt mà với REPOSITORY — cơ chế của các khối nền tảng dùng để cung cấp quyền truy vấn các domain object và đóng gói giao diện tới cơ sở dữ liệu (xem <FigRef figs="9.15">Hình 9.15</FigRef>).

</template>
</Parallel>

<Parallel>
<template #en>

Now this design has some problems. Most important, the details of the table structure have leaked into the DOMAIN LAYER; they should be isolated in a mapping layer that relates the domain objects to the relational tables. Implicitly duplicating that information here could hurt the modifiability and maintainability of the Invoice and Customer objects, because any change to their mappings now have to be tracked in more than one place. But this example is a simple illustration of how to keep the rule in just one place. Some objectrelational mapping frameworks provide the means to express such a query in terms of the model objects and attributes, generating the actual SQL in the infrastructure layer. This would let us have our cake and eat it too.

</template>
<template #vi>

Thiết kế này có vài vấn đề. Quan trọng nhất, chi tiết cấu trúc bảng đã rò rỉ vào DOMAIN LAYER; chúng đáng lẽ bị cô lập trong một tầng mapping liên hệ các domain object với các bảng quan hệ. Việc ngầm nhân đôi thông tin đó ở đây có thể làm tổn hại khả năng sửa đổi và bảo trì các object Invoice và Customer, vì mọi thay đổi mapping của chúng giờ phải được theo dõi ở nhiều hơn một chỗ. Nhưng ví dụ này minh họa đơn giản cách giữ quy tắc ở đúng một nơi. Một số framework mapping object-relational cung cấp phương tiện diễn đạt truy vấn như thế bằng chính các object và thuộc tính của model, rồi sinh SQL thật ở tầng hạ tầng. Như thế ta được cả hai: vừa ngọt vừa còn nguyên bánh.

</template>
</Parallel>

<Parallel>
<template #en>

When the infrastructure doesn't come to the rescue, we can refactor the SQL out of the expressive domain objects by adding a specialized query method to the Invoice Repository. To avoid embedding the rule into the REPOSITORY, we have to express the query in a more generic way, one that doesn't capture the rule but can be combined or placed in context to work the rule out (in this example, by using a double dispatch).

</template>
<template #vi>

Khi hạ tầng không cứu được ta, ta có thể tái cấu trúc để đưa SQL ra khỏi các domain object giàu tính diễn đạt bằng cách thêm cho Invoice Repository một method truy vấn chuyên biệt. Để tránh nhúng quy tắc vào REPOSITORY, ta phải diễn đạt truy vấn theo cách tổng quát hơn — cách không chứa sẵn quy tắc nhưng có thể được kết hợp hoặc đặt vào ngữ cảnh để thực hiện quy tắc (trong ví dụ này, bằng double dispatch).

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
public class InvoiceRepository {
    public Set selectWhereGracePeriodPast(Date aDate){
        //This is not a rule, just a specialized query
        String sql = whereGracePeriodPast_SQL(aDate);
        ResultSet queryResultSet = SQLDatabaseInterface.instance().executeQuery(sql);
        return buildInvoicesFromResultSet(queryResultSet);
    }

public String whereGracePeriodPast_SQL(Date aDate) {
    return "SELECT * FROM INVOICE, CUSTOMER" + " WHERE INVOICE.CUST_ID = CUSTOMER.ID" + " AND INVOICE.DUE_DATE + CUSTOMER.GRACE_PERIOD" + " < " + SQLUtility.dateAsSQL(aDate);
}
```

<CodeCaption en="Code" vi="Mã lệnh" />

```
public Set selectSatisfying(InvoiceSpecification spec) {
    return spec.satisfyingElementsFrom(this);
}
}
```

<Parallel>
<template #en>

The asSql() method on Invoice Specification is replaced with satisfyingElementsFrom(InvoiceRepository), which Delinquent Invoice Specification implements as:

</template>
<template #vi>

Method asSQL() trên Invoice Specification được thay bằng satisfyingElementsFrom(InvoiceRepository), mà Delinquent Invoice Specification cài đặt như sau:

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
public class DelinquentInvoiceSpecification {
    // Basic DelinquentInvoiceSpecification code here
    public Set satisfyingElementsFrom( InvoiceRepository repository) {
        //Delinquency rule is defined as: // "grace period past as of current date"
        return repository.selectWhereGracePeriodPast(currentDate);
    }
}
```

<Parallel>
<template #en>

This puts the SQL in the REPOSITORY, while the SPECIFICATION controls what query should be used. The rules aren't as neatly collected into the SPECIFICATION, but the essential declaration is there of what constitutes delinquency (that is, past grace period).

</template>
<template #vi>

Cách này đặt SQL vào REPOSITORY, còn SPECIFICATION quyết định truy vấn nào sẽ được dùng. Các quy tắc không được gom gọn gàng hết vào trong SPECIFICATION, nhưng phát biểu cốt lõi về cái gì cấu thành tình trạng quá hạn thanh toán (tức là đã vượt thời gian gia hạn) vẫn nằm đó.

</template>
</Parallel>

<Parallel>
<template #en>

The REPOSITORY now has a very specialized query that most likely will be used only in this case. That is acceptable, but depending on the relative numbers of Invoices that are overdue compared to those that are delinquent, an intermediate solution that leaves the REPOSITORY methods more generic may still give good performance, while keeping the SPECIFICATION more self-explanatory.

</template>
<template #vi>

REPOSITORY giờ có một truy vấn rất chuyên biệt, nhiều khả năng chỉ được dùng cho đúng trường hợp này. Điều đó chấp nhận được, nhưng tùy vào tỉ số tương đối giữa các Invoice đến hạn thanh toán so với các Invoice quá hạn thanh toán, một giải pháp trung gian giữ các method của REPOSITORY tổng quát hơn vẫn có thể cho hiệu năng tốt, đồng thời giữ SPECIFICATION dễ tự giải thích hơn.

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
public class InvoiceRepository {
    public Set selectWhereDueDateIsBefore(Date aDate) {
        String sql = whereDueDateIsBefore_SQL(aDate);
        ResultSet queryResultSet = SQLDatabaseInterface.instance().executeQuery(sql);
        return buildInvoicesFromResultSet(queryResultSet);
    }
```

<CodeCaption en="Code" vi="Mã lệnh" />

```
public String whereDueDateIsBefore_SQL(Date aDate) {
    return "SELECT * FROM INVOICE" + " WHERE INVOICE.DUE_DATE" + " < " + SQLUtility.dateAsSQL(aDate);
}

public Set selectSatisfying(InvoiceSpecification spec) {
    return spec.satisfyingElementsFrom(this);
}
}

public class DelinquentInvoiceSpecification {
    //Basic DelinquentInvoiceSpecification code here
    public Set satisfyingElementsFrom( InvoiceRepository repository) {
        Collection pastDueInvoices = repository.selectWhereDueDateIsBefore(currentDate);
        Set delinquentInvoices = new HashSet();
        Iterator it = pastDueInvoices.iterator();
        while (it.hasNext()) {
            Invoice anInvoice = (Invoice) it.next();
            if (this.isSatisfiedBy(anInvoice)) delinquentInvoices.add(anInvoice);
        }

    return delinquentInvoices;
}
}
```

<Parallel>
<template #en>

We'll take a performance hit with this code, because we pull out more Invoices and then have to select from them in memory. Whether this is an acceptable cost for the better factoring of responsibility depends entirely on circumstances. There are many ways to implement the interactions between SPECIFICATIONS and REPOSITORIES, to take advantage of the development platform, while keeping the basic responsibilities in place.

</template>
<template #vi>

Code này chịu một chút thiệt hại hiệu năng, vì ta kéo ra nhiều Invoice hơn rồi phải chọn tiếp trong bộ nhớ. Có đáng trả cái giá đó cho việc phân bổ trách nhiệm đẹp hơn hay không hoàn toàn tùy hoàn cảnh. Có nhiều cách cài đặt tương tác giữa SPECIFICATION và REPOSITORY để tận dụng nền tảng phát triển, mà vẫn giữ nguyên các trách nhiệm cơ bản.

</template>
</Parallel>

<Parallel>
<template #en>

Sometimes, to improve performance, or more likely to tighten security, queries may be implemented on the server as stored procedures. In that case, the SPECIFICATION could carry only the parameters allowed by the stored procedure. For all that, there is no difference in the model between these various implementations. The choice of implementation is free except where specifically constrained by the model. The price comes in a more cumbersome way of writing and maintaining queries.

</template>
<template #vi>

Đôi khi, để cải thiện hiệu năng, hoặc khả năng cao hơn là để siết an ninh, các truy vấn được cài đặt trên máy chủ dưới dạng stored procedure. Khi đó, SPECIFICATION chỉ có thể mang theo các tham số mà stored procedure cho phép. Dù vậy, về phía model không có gì khác biệt giữa các cài đặt này. Việc chọn cài đặt hoàn toàn tự do, trừ những chỗ model đặc biệt ràng buộc. Cái giá phải trả là cách viết và bảo trì truy vấn cồng kềnh hơn.

</template>
</Parallel>

<Parallel>
<template #en>

This discussion barely scratches the surface of the challenges of combining SPECIFICATIONS with databases, and I'll make no attempt to cover all the considerations that may arise. I just want to give a taste of the kind of choices that have to be made. Mee and Hieatt discuss a few of the technical issues involved in designing REPOSITORIES with SPECIFICATIONS in Fowler 2003.

</template>
<template #vi>

Thảo luận này mới chỉ liếc qua bề mặt của các thử thách khi kết hợp SPECIFICATION với cơ sở dữ liệu, và tôi không cố bao quát mọi vấn đề có thể nảy sinh. Tôi chỉ muốn cho thấy loại lựa chọn phải đưa ra. Mee và Hieatt bàn vài vấn đề kỹ thuật trong việc thiết kế REPOSITORY với SPECIFICATION trong Fowler 2003.

</template>
</Parallel>

<BiHeading anchor="applying-and-implementing-specification-s3" en="Building to Order (Generating)" vi="Tạo theo đơn đặt hàng (sinh đối tượng)" />

<Parallel>
<template #en>

When the Pentagon wants a new fighter jet, officials write a specification. This specification may require that the jet reach Mach 2, that it have a range of 1800 miles, that it cost no more than \$50 million, and so on. But however detailed it is, the specification is not a design for a plane, much less a plane. An aerospace engineering company will take the specification and create one or more designs based on it. Competing companies may produce different designs, all of which presumably satisfy the original spec.

</template>
<template #vi>

Khi Bộ Quốc phòng Mỹ muốn một chiếc tiêm kích mới, các quan chức viết một bản đặc tả. Đặc tả này có thể đòi hỏi máy bay đạt Mach 2, có tầm bay 1800 dặm, chi phí không vượt quá 50 triệu đô, v.v. Nhưng dù chi tiết đến đâu, đặc tả cũng không phải là một thiết kế máy bay, càng không phải một chiếc máy bay. Một công ty kỹ thuật hàng không sẽ nhận bản đặc tả và tạo ra một hoặc nhiều thiết kế dựa trên nó. Các công ty cạnh tranh nhau có thể cho ra những thiết kế khác nhau, mà tất cả đều hợp lý là đáp ứng bản đặc tả gốc.

</template>
</Parallel>

<Parallel>
<template #en>

Many computer programs generate things, and those things have to be specified. When you place a picture into a word-processing document, the text flows around it. You have specified the location of the picture, and perhaps the style of text flow. The exact placement of the words on the page is then worked out by the word processor in such a way that it meets your specification.

</template>
<template #vi>

Nhiều chương trình máy tính sinh ra các thứ, và những thứ đó cần được đặc tả. Khi bạn chèn một bức ảnh vào tài liệu soạn thảo văn bản, chữ sẽ chảy quanh ảnh. Bạn đã đặc tả vị trí của bức ảnh, có khi cả kiểu dáng dòng chữ chảy quanh. Cách xếp chữ chính xác trên trang rồi được phần mềm soạn thảo tính sao cho đáp ứng đặc tả của bạn.

</template>
</Parallel>

<Parallel>
<template #en>

Although it may not be apparent at first, this is the same concept of a SPECIFICATION that was applied to validation and selection. We are specifying criteria for objects that are not yet present. The implementation will be quite different, however. This SPECIFICATION is not a filter for preexisting objects, as with querying. It is not a test for an existing object, as with validation. This time, a whole new object or set of objects will be made or reconfigured to satisfy the SPECIFICATION.

</template>
<template #vi>

Dù thoạt nhìn không rõ ràng, đây chính là cùng khái niệm SPECIFICATION đã áp dụng cho kiểm tra hợp lệ và truy vấn chọn. Ta đang đặc tả tiêu chí cho những object chưa tồn tại. Tuy nhiên cài đặt sẽ khá khác. SPECIFICATION này không phải bộ lọc cho các object có sẵn như khi truy vấn. Nó cũng không phải phép thử trên một object đang có như khi kiểm tra hợp lệ. Lần này, một object hoàn toàn mới hoặc một tập object sẽ được tạo ra hoặc tái cấu hình để thỏa mãn SPECIFICATION.

</template>
</Parallel>

<Parallel>
<template #en>

Without using SPECIFICATION, a generator can be written that has procedures or a set of instructions that create the needed objects. This code implicitly defines the behavior of the generator.

</template>
<template #vi>

Nếu không dùng SPECIFICATION, ta vẫn viết được một generator gồm các thủ tục hoặc một bộ chỉ lệnh tạo ra các object cần thiết. Code đó định nghĩa ngầm hành vi của generator.

</template>
</Parallel>

<Parallel>
<template #en>

Instead, an interface of the generator that is defined in terms of a descriptive SPECIFICATION explicitly constrains the generator's products. This approach has several advantages.

</template>
<template #vi>

Thay vào đó, một interface của generator được định nghĩa bằng một SPECIFICATION mô tả sẽ ràng buộc tường minh các sản phẩm của generator. Cách tiếp cận này có vài lợi thế.

</template>
</Parallel>

<Parallel>
<template #en>

- The generator's implementation is decoupled from its interface. The SPECIFICATION declares the requirements for the output but does not define how that result is reached.
- The interface communicates its rules explicitly, so developers can know what to expect from the generator without understanding all details of its operation. The only way to predict the behavior of a procedurally defined generator is to run cases or to understand every line of code.
- The interface is more flexible, or can be enhanced with more flexibility, because the statement of the request is in the hands of the client, while the generator is only obligated to fulfill the letter of the SPECIFICATION.
- Last, but not least, this kind of interface is easier to test, because the model contains an explicit way to define input into the generator that is also a validation of the output. That is, the same SPECIFICATION that is passed into the generator's interface to constrain the creation process can also be used, in its validation role (if the implementation supports it) to confirm that the created object is correct. (This is an example of an ASSERTION, discussed in Chapter 10.)

</template>
<template #vi>

- Cài đặt của generator được tách rời khỏi interface của nó. SPECIFICATION tuyên bố các yêu cầu cho đầu ra nhưng không định nghĩa cách đạt tới kết quả đó.
- Interface truyền đạt quy tắc của nó một cách tường minh, nhờ đó các nhà phát triển biết mình có thể kỳ vọng gì ở generator mà không cần hiểu mọi chi tiết vận hành của nó. Cách duy nhất để dự đoán hành vi của một generator định nghĩa theo thủ tục là chạy thử các ca hoặc hiểu từng dòng code.
- Interface linh hoạt hơn, hoặc có thể được nâng cấp linh hoạt hơn nữa, vì phát biểu của yêu cầu nằm trong tay client, còn generator chỉ có nghĩa vụ thực hiện đúng chữ của SPECIFICATION.
- Cuối cùng (mà không kém quan trọng), kiểu interface này dễ kiểm thử hơn, vì model chứa một cách tường minh để định nghĩa đầu vào cho generator vốn đồng thời là phép kiểm tra hợp lệ cho đầu ra. Cụ thể, cùng một SPECIFICATION được truyền vào interface của generator để ràng buộc quá trình tạo cũng có thể được dùng, trong vai trò kiểm tra hợp lệ (nếu cài đặt hỗ trợ), để xác nhận object tạo ra là đúng. (Đây là một ví dụ về ASSERTION, sẽ bàn ở Chương 10.)

</template>
</Parallel>

<Parallel>
<template #en>

Building to order can mean creation of an object from scratch, but it can also be a configuration of preexisting objects to satisfy the SPEC.

</template>
<template #vi>

Tạo theo đơn đặt hàng có thể là dựng một object từ đầu, nhưng cũng có thể là cấu hình lại các object có sẵn sao cho thỏa mãn bản đặc tả.

</template>
</Parallel>

<BiHeading anchor="applying-and-implementing-specification-s4" en="Example" vi="Ví dụ" />

<BiHeading anchor="applying-and-implementing-specification-s5" en="Chemical Warehouse Packer" vi="Trình xếp kho hóa chất" />

<Parallel>
<template #en>

There is a warehouse in which various chemicals are stored in stacks of large containers, similar to boxcars. Some chemicals are inert and can be stored just about anywhere. Some are volatile and have to be stored in specially ventilated containers. Some are explosive and have to be stored in specially armored containers. There are also rules about the combinations allowed in a container.

</template>
<template #vi>

Có một nhà kho nơi nhiều loại hóa chất được lưu trong các chồng container lớn kiểu toa xe. Một số hóa chất trơ, có thể để gần như bất cứ đâu. Một số dễ bay hơi phải để trong container thông gió đặc biệt. Một số dễ nổ phải để trong container bọc giáp đặc biệt. Ngoài ra còn có quy tắc về các tổ hợp được phép cùng nằm trong một container.

</template>
</Parallel>

<Parallel>
<template #en>

The goal is to write software that will find an efficient and safe way to put the chemicals in the containers.

</template>
<template #vi>

Mục tiêu là viết phần mềm tìm ra cách xếp hóa chất vào container vừa hiệu quả vừa an toàn.

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="9.16">Figure 9.16</FigRef> A model for warehouse storage

</template>
<template #vi>

<FigRef figs="9.16">Hình 9.16</FigRef> Một model cho việc lưu kho

</template>
</Parallel>

<figure id="fig-9-16" data-figs="9.16">
  <img src="/figs/ch09/fig-9-16.png" alt="Fig. 9.16" />
  <figcaption><strong>Fig. 9.16</strong> A model for warehouse storage<br><strong>Hình 9.16</strong> Một model cho việc lưu kho</figcaption>
</figure>

<Parallel>
<template #en>

We could start by writing a procedure to take a chemical and place it in a container, but instead, let's start with the validation problem. This will force us to make the rules explicit, and it will give us a way to test the final implementation.

</template>
<template #vi>

Ta có thể bắt đầu bằng viết một thủ tục lấy một hóa chất rồi đặt nó vào một container; nhưng thay vào đó, hãy bắt đầu từ bài toán kiểm tra hợp lệ. Điều này buộc ta phải làm cho các quy tắc trở nên tường minh, và cho ta cách thử nghiệm cài đặt cuối cùng.

</template>
</Parallel>

<Parallel>
<template #en>

Each chemical will have a container SPECIFICATION:

</template>
<template #vi>

Mỗi hóa chất sẽ có một container SPECIFICATION:

</template>
</Parallel>

<Parallel>
<template #en>

| Chemical           | Container Specification                  |
|--------------------|------------------------------------------|
| TNT                | Armored container                        |
| Sand               |                                          |
| Biological Samples | Must not share container with explosives |
| Ammonia            | Ventilated container                     |

</template>
<template #vi>

| Hóa chất           | Đặc tả container                          |
|--------------------|------------------------------------------|
| TNT                | Container bọc giáp                        |
| Cát                |                                          |
| Mẫu sinh học       | Không được chung container với chất nổ    |
| Amoniac            | Container thông gió                       |

</template>
</Parallel>

<Parallel>
<template #en>

Now, if we write these as Container Specifications, we should be able to take a configuration of packed containers and test to see if it meets these constraints.

</template>
<template #vi>

Giờ, nếu ta viết các quy tắc này thành các Container Specification, ta phải có thể lấy một cấu hình container đã xếp và thử xem nó đáp ứng các ràng buộc này hay không.

</template>
</Parallel>

<Parallel>
<template #en>

| Container Features   | Contents                   | Specification Satisfied?   |
|----------------------|----------------------------|----------------------------|
| Armored              | 20 lbs. TNT 500 lbs. sand  | ✓                          |
|                      | 50 lbs. biological samples | ✓                          |
|                      | Ammonia                    | ✗                          |

</template>
<template #vi>

| Đặc điểm container   | Nội dung                   | Đáp ứng đặc tả?           |
|----------------------|----------------------------|----------------------------|
| Bọc giáp             | 20 lbs TNT 500 lbs cát     | ✓                          |
|                      | 50 lbs mẫu sinh học        | ✓                          |
|                      | Amoniac                    | ✗                          |

</template>
</Parallel>

<Parallel>
<template #en>

A method on Container Specification, isSatisfied(), would have to be implemented to check for needed ContainerFeatures. For example, the SPEC attached to an explosive chemical would look for the "armored" feature:

</template>
<template #vi>

Một method trên Container Specification, isSatisfied(), sẽ phải được cài đặt để kiểm tra các ContainerFeature cần có. Chẳng hạn, SPEC gắn với một hóa chất dễ nổ sẽ tìm đặc điểm "bọc giáp":

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
public class ContainerSpecification {
    private ContainerFeature requiredFeature;
```

<CodeCaption en="Code" vi="Mã lệnh" />

```
public ContainerSpecification(ContainerFeature required) {
    requiredFeature = required;
}
boolean isSatisfiedBy(Container aContainer){
    return aContainer.getFeatures().contains(requiredFeature);
}
```

<CodeCaption en="Code" vi="Mã lệnh" />

```
}

Here is sample client code to set up an explosive chemical: tnt.setContainerSpecification( new ContainerSpecification(ARMORED)) ;
```

<Parallel>
<template #en>

A method on a Container object, isSafelyPacked(), will confirm that Container has all the features specified by the Chemicals it contains:

</template>
<template #vi>

Một method trên object Container, isSafelyPacked(), sẽ xác nhận rằng Container có đủ mọi đặc điểm mà các Chemical chứa trong nó đặc tả:

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
boolean isSafelyPacked(){
    Iterator it = contents.iterator();
    while (it.hasNext()) {
        Drum drum = (Drum) it.next();
        if (!drum.containerSpecification().isSatisfiedBy(this)) return false;
    }

return true;
}
```

<Parallel>
<template #en>

At this point, we could write a monitoring application that would take the inventory database and report any unsafe situations.

</template>
<template #vi>

Đến đây, ta đã có thể viết một ứng dụng giám sát lấy cơ sở dữ liệu tồn kho và báo cáo mọi tình huống không an toàn.

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
Iterator it = containers.iterator();
while (it.hasNext()) {
    Container container = (Container) it.next();
    if (!container.isSafelyPacked()) unsafeContainers.add(container);
}
```

<Parallel>
<template #en>

This is not the software we've been asked to write. It would be good to let the business people know about the opportunity, but we have been charged with designing a packer. What we have is a test for a packer. This understanding of the domain and our SPECIFICATION-based model put us in a position to define a clear and simple interface for a SERVICE that will take collections of Drums and Containers and pack them in compliance with the rules.

</template>
<template #vi>

Đây không phải phần mềm chúng ta được giao viết. Thông báo cho phía nghiệp vụ biết cơ hội này cũng hay, nhưng nhiệm vụ của ta là thiết kế một trình xếp kho. Điều ta đang có là một bộ thử cho trình xếp kho. Sự hiểu biết domain này cùng model dựa trên SPECIFICATION đặt ta vào vị trí xác định một interface rõ ràng và đơn giản cho một SERVICE nhận các tập hợp Drum và Container rồi xếp chúng theo đúng quy tắc.

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
public interface WarehousePacker {
    public void pack(Collection containersToFill, Collection drumsToPack) throws NoAnswerFoundException;
    /* ASSERTION: At end of pack(), the ContainerSpecification of each Drum shall be satisfied by its Container. If no complete solution can be found, an exception shall be thrown. */
}
```

<Parallel>
<template #en>

Now the task of designing an optimized constraint solver to fulfill the responsibilities of the Packer service has been decoupled from the rest of the application, and those mechanisms will not clutter the part of the design that expresses the model. (See "Declarative Style of Design," Chapter 10, and COHESIVE MECHANISM, Chapter 15.) Yet the rules governing packing have not been pulled out of the domain objects.

</template>
<template #vi>

Như vậy, nhiệm vụ thiết kế một bộ giải ràng buộc tối ưu để hoàn thành trách nhiệm của service Packer đã được tách khỏi phần còn lại của ứng dụng, và các cơ chế đó sẽ không làm rối phần thiết kế diễn đạt model. (Xem "Declarative Style of Design" ở Chương 10 và COHESIVE MECHANISM ở Chương 15.) Vậy mà các quy tắc chi phối việc xếp kho vẫn chưa hề bị bong khỏi các domain object.

</template>
</Parallel>

<BiHeading anchor="applying-and-implementing-specification-s6" en="Example" vi="Ví dụ" />

<BiHeading anchor="applying-and-implementing-specification-s7" en="A Working Prototype of the Warehouse Packer" vi="Một nguyên mẫu chạy được của trình xếp kho" />

<Parallel>
<template #en>

Writing the optimization logic to make the warehouse packing software work is a big job. A small team of developers and business experts have split off and have set to work on it, but they haven't even begun to code. Meanwhile, another small team is developing the application that will allow users to pull inventory from the database, feed it to the Packer, and interpret the results. They are trying to design for the anticipated Packer. But all they can do is mock up a UI and work on some database integration code. They can't show the users an interface with meaningful behavior to get good feedback. For the same reason, the Packer team is working in a vacuum too.

</template>
<template #vi>

Viết logic tối ưu cho phần mềm xếp kho hoạt động là một công việc lớn. Một nhóm nhỏ các nhà phát triển và chuyên gia nghiệp vụ đã tách ra bắt tay vào việc, nhưng họ thậm chí chưa kịp viết dòng code nào. Trong lúc đó, một nhóm nhỏ khác đang phát triển ứng dụng cho phép người dùng kéo dữ liệu tồn kho từ cơ sở dữ liệu, đưa vào Packer, rồi diễn giải kết quả. Họ cố thiết kế cho một Packer như kỳ vọng. Nhưng họ chỉ mới mock được UI và viết thêm chút code tích hợp cơ sở dữ liệu. Họ không thể cho người dùng xem một giao diện có hành vi thật để lấy phản hồi tốt. Vì lý do tương tự, nhóm Packer cũng đang làm việc trong chân không.

</template>
</Parallel>

<Parallel>
<template #en>

With the domain objects and SERVICE interface made in the warehouse packer example, the application team realizes they could build a very simple implementation of a Packer that could help the development process move along, allowing work to go forward in parallel and closing the feedback loop, which only reaches full effect with a working end-to-end system.

</template>
<template #vi>

Với các domain object và interface của SERVICE đã có từ ví dụ trình xếp kho, nhóm ứng dụng nhận ra họ có thể dựng một cài đặt Packer rất đơn giản giúp tiến trình phát triển tiến lên, cho phép các mảng việc đi song song và khép kín vòng phản hồi — thứ chỉ đạt hiệu lực trọn vẹn khi có một hệ thống chạy được từ đầu đến cuối.

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
public class Container {
    private double capacity;
    private Set contents;
    //Drums
    public boolean hasSpaceFor(Drum aDrum) {
        return remainingSpace() >= aDrum.getSize();
    }

public double remainingSpace() {
    double totalContentSize = 0.0;
    Iterator it = contents.iterator();
    while (it.hasNext()) {
        Drum aDrum = (Drum) it.next();
        totalContentSize = totalContentSize + aDrum.getSize();
    }

return capacity - totalContentSize;
}

public boolean canAccommodate(Drum aDrum) {
    return hasSpaceFor(aDrum) && aDrum.getContainerSpecification().isSatisfiedBy(this);
}
}

public class PrototypePacker implements WarehousePacker {
    public void pack(Collection containers, Collection drums) throws NoAnswerFoundException {
        /* This method fulfills the ASSERTION as written. However, when an exception is thrown, Containers' contents may have changed. Rollback must be handled at a higher level. */ Iterator it = drums.iterator();
        while (it.hasNext()) {
            Drum drum = (Drum) it.next();
            Container container = findContainerFor(containers, drum);
            container.add(drum);
        }
}
```

<BiHeading anchor="applying-and-implementing-specification-s8" en="Clearing Development Logjams with Working Prototypes" vi="Gỡ tắc nghẽn phát triển bằng nguyên mẫu chạy được" />

<Parallel>
<template #en>

One team has to wait for working code from another in order to move forward. Both teams have to wait for full integration to exercise their components or get feedback from users. This kind of congestion can often be eased by a MODEL-DRIVEN prototype of a key component, even if it does not satisfy all requirements. When implementation is decoupled from interface, then having any working implementation at all allows flexibility for project work to go in parallel. When the time is right, the prototype can be replaced by a more effective implementation. In the meantime, all other parts of the system have something to interact with during development.

</template>
<template #vi>

Một đội phải chờ code chạy được của đội khác mới tiến lên được. Cả hai đội đều phải chờ tích hợp trọn vẹn mới có thể vận hành các thành phần của mình hoặc lấy phản hồi từ người dùng. Loại tắc nghẽn này thường có thể được xoa dịu bằng một nguyên mẫu theo hướng model của một thành phần chủ chốt, ngay cả khi nó chưa đáp ứng mọi yêu cầu. Khi cài đặt được tách rời khỏi interface, thì chỉ cần có một cài đặt chạy được thôi là đã mở ra sự linh hoạt cho các mảng dự án tiến hành song song. Đến thời điểm chín muồi, nguyên mẫu có thể được thay bằng một cài đặt hiệu quả hơn. Trong thời gian chờ, mọi phần khác của hệ thống đều có thứ để tương tác trong lúc phát triển.

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
public Container findContainerFor( Collection containers, Drum drum) throws NoAnswerFoundException {
    Iterator it = containers.iterator();
    while (it.hasNext()) {
        Container container = (Container) it.next();
        if (container.canAccommodate(drum)) return container;
    }
throw new NoAnswerFoundException();
}
}
```

<Parallel>
<template #en>

Granted that this code leaves a lot to be desired. It might pack sand into specialty containers and then run out of room before it packs the hazardous chemicals. It certainly doesn't optimize revenues. But a lot of optimization problems are never solved perfectly anyway. This implementation does follow the rules that have been stated so far.

</template>
<template #vi>

Thừa nhận là code này còn nhiều điều đáng mong muốn. Nó có thể xếp cát vào các container đặc biệt rồi hết chỗ trước khi xếp các hóa chất nguy hiểm. Nó chắc chắn không tối ưu doanh thu. Nhưng rất nhiều bài toán tối ưu hóa vốn chẳng bao giờ được giải hoàn hảo. Cài đặt này vẫn tuân theo các quy tắc đã nêu đến giờ.

</template>
</Parallel>

<Parallel>
<template #en>

Having this prototype lets the application developers move at full speed, including all integrations with external systems. The Packer development team also gets feedback as domain experts interact with the prototype and firm up their ideas, helping clarify requirements and priorities. The Packer team decides to take over the prototype and tweak it to test ideas.

</template>
<template #vi>

Có nguyên mẫu này, các nhà phát triển ứng dụng chạy hết tốc độ, kể cả toàn bộ tích hợp với hệ thống bên ngoài. Nhóm phát triển Packer cũng nhận được phản hồi khi các chuyên gia domain tương tác với nguyên mẫu và chốt dần ý tưởng, giúp làm rõ yêu cầu và độ ưu tiên. Nhóm Packer quyết định tiếp quản nguyên mẫu và chỉnh nó để thử ý tưởng.

</template>
</Parallel>

<Parallel>
<template #en>

They also keep the interface up-to-date with their latest design, forcing refactoring of the application, and some domain objects, thereby tackling the integration problems early.

</template>
<template #vi>

Họ cũng giữ interface cập nhật với thiết kế mới nhất của mình, buộc phải tái cấu trúc phần ứng dụng và vài domain object, nhờ đó đối mặt sớm với các vấn đề tích hợp.

</template>
</Parallel>

<Parallel>
<template #en>

As soon as the sophisticated Packer is ready, integration is a breeze because it has been written to a well-characterized interfacethe same interface and ASSERTIONS that the application was written for when interacting with the prototype.

</template>
<template #vi>

Ngay khi Packer tinh vi sẵn sàng, tích hợp chỉ còn là chuyện dễ, vì nó đã được viết cho một interface được đặc tả rõ ràng — cùng interface và các ASSERTION mà ứng dụng đã viết để tương tác với nguyên mẫu.

</template>
</Parallel>

<Parallel>
<template #en>

It took specialists in optimization algorithms months to get it right. They benefited from the feedback they could get from users interacting with the prototype. In the meantime, all other parts of the system have something to interact with during development.

</template>
<template #vi>

Các chuyên gia về thuật toán tối ưu mất nhiều tháng mới hoàn thiện nó. Họ hưởng lợi từ phản hồi của người dùng tương tác với nguyên mẫu. Trong thời gian đó, mọi phần khác của hệ thống vẫn có thứ để tương tác trong lúc phát triển.

</template>
</Parallel>

<Parallel>
<template #en>

Here we have an example of a "simplest thing that could possibly work" that actually becomes possible because of a more sophisticated model. We can have a functioning prototype of a very complex component in a couple dozen lines of easily understood code. A less MODEL-DRIVEN approach would be harder to understand, would be harder to upgrade (because the Packer would be more coupled to the rest of the design), and in this case, would likely take longer to prototype.

</template>
<template #vi>

Đây là một ví dụ về "thứ đơn giản nhất có thể chạy được" — thứ thực sự trở nên khả thi nhờ một model tinh tế hơn. Ta có thể có một nguyên mẫu hoạt động được của một thành phần rất phức tạp chỉ bằng vài chục dòng code dễ hiểu. Một cách tiếp cận ít theo hướng model hơn sẽ khó hiểu hơn, khó nâng cấp hơn (vì Packer sẽ ghép chặt hơn với phần còn lại của thiết kế), và trong trường hợp này, có khi còn lâu hơn mới xong nguyên mẫu.

</template>
</Parallel>



