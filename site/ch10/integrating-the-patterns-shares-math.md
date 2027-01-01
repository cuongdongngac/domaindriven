---
title: "Integrating the Patterns: Shares Math"
description: "Tích hợp các pattern: bài toán chia cổ phần"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Các hướng khai triển</span><span class=\"nav-en\">Angles of Attack</span></span>"
  link: "/ch10/angles-of-attack"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 11: Áp dụng Analysis Pattern</span><span class=\"nav-en\">Chapter 11: Applying Analysis Patterns</span></span>"
  link: "/ch11/chapter-intro"
---

<BiHeading anchor="integrating-the-patterns-shares-math" en="Integrating the Patterns: Shares Math" vi="Tích hợp các pattern: bài toán chia cổ phần" />

<Parallel>
<template #en>

Chapter 8 told the story of a model breakthrough on a project to build a syndicated loan system. Now this example will go into detail, focusing on just one feature of a design comparable to the one on that project.

</template>
<template #vi>

Chương 8 đã kể chuyện một bước đột phá model trong dự án xây hệ thống cho vay hợp vốn. Giờ ví dụ này sẽ đi vào chi tiết, chỉ tập trung vào một tính năng của một thiết kế tương đương với thiết kế trong dự án đó.

</template>
</Parallel>

<Parallel>
<template #en>

One requirement of that application was that when the borrower makes a principal payment, the money is, by default, prorated according to the lenders' shares in the loan.

</template>
<template #vi>

Một yêu cầu của ứng dụng ấy là khi bên vay trả gốc, số tiền mặc định được chia theo tỉ lệ phần của các bên cho vay trong khoản vay.

</template>
</Parallel>

<BiHeading anchor="integrating-the-patterns-shares-math-s1" en="Initial Design for Payment Distribution" vi="Thiết kế ban đầu cho phân phối khoản thanh toán" />

<Parallel>
<template #en>

As we refactor it, this code will get easier to understand, so don't get stuck on this version.

</template>
<template #vi>

Khi ta tái cấu trúc, code này sẽ dễ hiểu dần, nên đừng kẹt cứng ở bản này.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch10/misc-053.png" alt="illustration" />

<CodeCaption en="Code" vi="Mã lệnh" />

```
public class Loan {
    private Map shares;
    //Accessors, constructors, and very simple methods are excluded
    public Map distributePrincipalPayment(double paymentAmount) {
        Map paymentShares = new HashMap();
        Map loanShares = getShares();
        double total = getAmount();
        Iterator it = loanShares.keySet().iterator();
        while(it.hasNext()) {
            Object owner = it.next();
            double initialLoanShareAmount = getShareAmount(owner);
            double paymentShareAmount = initialLoanShareAmount / total * paymentAmount;
            Share paymentShare = new Share(owner, paymentShareAmount);
            paymentShares.put(owner, paymentShare);
            double newLoanShareAmount = initialLoanShareAmount - paymentShareAmount;
```

<CodeCaption en="Code" vi="Mã lệnh" />

```
Share newLoanShare = new Share(owner, newLoanShareAmount);
loanShares.put(owner, newLoanShare);
}
return paymentShares;
}

public double getAmount() {
    Map loanShares = getShares();
    double total = 0.0;
    Iterator it = loanShares.keySet().iterator();
    while(it.hasNext()) {
        Share loanShare = (Share) loanShares.get(it.next());
        total = total + loanShare.getAmount();
    }
return total;
}
}
```

<BiHeading anchor="integrating-the-patterns-shares-math-s2" en="Separating Commands and SIDE-EFFECT-FREE FUNCTIONS" vi="Tách lệnh khỏi SIDE-EFFECT-FREE FUNCTION" />

<Parallel>
<template #en>

This design already has INTENTION-REVEALING INTERFACES. But the distributePaymentPrincipal() method does a dangerous thing: It calculates the shares for distribution and also modifies the Loan. Let's refactor to separate the query from the modifier.

</template>
<template #vi>

Thiết kế này đã có INTENTION-REVEALING INTERFACE. Nhưng method distributePrincipalPayment() làm một việc nguy hiểm: nó vừa tính các phần để phân phối, vừa sửa đổi Loan. Hãy tái cấu trúc để tách phần truy vấn khỏi phần sửa đổi.

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="10.17">Figure 10.17</FigRef>

</template>
<template #vi>

<FigRef figs="10.17">Hình 10.17</FigRef>

</template>
</Parallel>

<figure id="fig-10-17" data-figs="10.17">
  <img src="/figs/ch10/fig-10-17.png" alt="Fig. 10.17" />
  <figcaption><strong>Fig. 10.17</strong> <br><strong>Hình 10.17</strong> </figcaption>
</figure>

<CodeCaption en="Code" vi="Mã lệnh" />

```
public void applyPrincipalPaymentShares(Map paymentShares) {
    Map loanShares = getShares();
    Iterator it = paymentShares.keySet().iterator();
    while(it.hasNext()) {
        Object lender = it.next();
        Share paymentShare = (Share) paymentShares.get(lender);
        Share loanShare = (Share) loanShares.get(lender);
        double newLoanShareAmount = loanShare.getAmount() - paymentShare.getAmount();
```

<CodeCaption en="Code" vi="Mã lệnh" />

```
Share newLoanShare = new Share(lender, newLoanShareAmount);
loanShares.put(lender, newLoanShare);
}
}

public Map calculatePrincipalPaymentShares(double paymentAmount) {
    Map paymentShares = new HashMap();
    Map loanShares = getShares();
    double total = getAmount();
    Iterator it = loanShares.keySet().iterator();
    while(it.hasNext()) {
        Object lender = it.next();
        Share loanShare = (Share) loanShares.get(lender);
        double paymentShareAmount = loanShare.getAmount() / total * paymentAmount;
        Share paymentShare = new Share(lender, paymentShareAmount);
        paymentShares.put(lender, paymentShare);
    }
return paymentShares;
}
Client code now looks like this: Map distribution = aLoan.calculatePrincipalPaymentShares(paymentAmount);
aLoan.applyPrincipalPaymentShares(distribution);
```

<Parallel>
<template #en>

Not too bad. The FUNCTIONS have encapsulated a lot of complexity behind INTENTION-REVEALING INTERFACES. But the code does begin to multiply some when we add applyDrawdown(), calculateFeePaymentShares(), and so on. Each extension complicates the code and weighs it down. This might be a point where the granularity is too coarse. The conventional approach would be to break the calculation methods down into subroutines. That could well be a good step along the way, but we ultimately want to see the underlying conceptual boundaries and deepen the model. The elements of a design with such a CONCEPT-CONTOURING grain could be combined to produce the needed variations.

</template>
<template #vi>

Không tệ lắm. Các FUNCTION đã đóng gói được nhiều độ phức tạp sau INTENTION-REVEALING INTERFACE. Nhưng code bắt đầu nhân lên khi ta thêm applyDrawdown(), calculateFeePaymentShares(), v.v. Mỗi phần mở rộng làm code rắc rối và nặng thêm. Có thể đây là điểm độ hạt quá thô. Cách thông thường là bẻ các method tính toán xuống thành subroutine. Đó có thể là một bước tốt dọc đường, nhưng rốt cuộc ta muốn thấy các ranh giới khái niệm nền tảng và làm sâu thêm model. Các phần tử của một thiết kế có độ hạt theo CONCEPTUAL CONTOUR như vậy có thể được tổ hợp để tạo nên các biến thể cần thiết.

</template>
</Parallel>

<BiHeading anchor="integrating-the-patterns-shares-math-s3" en="Making an Implicit Concept Explicit" vi="Biểu hiện hóa một khái niệm ngầm" />

<Parallel>
<template #en>

There are enough pointers now to start probing for that new model. The Share objects are passive in this implementation, and they are being manipulated in complex, low-level ways. This is because most of the rules and calculations about shares don't apply to single shares, but to groups of them. There is a missing concept: shares are related to each other as parts making up a whole. Making this concept explicit will let us express those rules and calculations more succinctly.

</template>
<template #vi>

Đã đủ manh mối để bắt đầu dò tìm model mới. Trong cài đặt này, các object Share thụ động, và chúng đang bị thao túng theo những cách phức tạp, tầm thấp. Đó là vì phần lớn các quy tắc và phép tính về shares không áp cho từng share đơn lẻ, mà cho các nhóm chúng. Có một khái niệm bị thiếu: các share liên hệ với nhau như các phần hợp thành một tổng thể. Tường minh hóa khái niệm này sẽ cho phép ta diễn đạt những quy tắc và phép tính ấy một cách gọn hơn.

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="10.18">Figure 10.18</FigRef>

</template>
<template #vi>

<FigRef figs="10.18">Hình 10.18</FigRef>

</template>
</Parallel>

<figure id="fig-10-18" data-figs="10.18">
  <img src="/figs/ch10/fig-10-18.png" alt="Fig. 10.18" />
  <figcaption><strong>Fig. 10.18</strong> <br><strong>Hình 10.18</strong> </figcaption>
</figure>

<Parallel>
<template #en>

The Share Pie represents the total distribution of a specific Loan. It is an ENTITY whose identity is local within the AGGREGATE of the Loan. The actual distribution calculations can be delegated to the Share Pie.

</template>
<template #vi>

Share Pie đại diện cho tổng phân phối của một Loan cụ thể. Nó là một ENTITY có bản sắc cục bộ trong AGGREGATE của Loan. Các phép tính phân phối thực tế có thể được ủy quyền cho Share Pie.

</template>
</Parallel>

<figure id="fig-10-20" data-figs="10.20">
  <img src="/figs/ch10/fig-10-20.png" alt="Fig. 10.20" />
  <figcaption><strong>Fig. 10.20</strong> <br><strong>Hình 10.20</strong> </figcaption>
</figure>

<CodeCaption en="Code" vi="Mã lệnh" />

```
public void applyPrincipalPayment(Map paymentShares) {
    shares.decrease(paymentShares);
}
}
```

<Parallel>
<template #en>

The Loan is simplified, and the Share calculations are centralized in a VALUE OBJECT focused on that responsibility. Still, the calculations haven't really become more versatile or easier to use.

</template>
<template #vi>

Loan được giản lược, và các phép tính về Share được tập trung vào một VALUE OBJECT chuyên trách nhiệm đó. Tuy vậy, các phép tính vẫn chưa thực sự trở nên đa năng hay dễ dùng hơn.

</template>
</Parallel>

<BiHeading anchor="integrating-the-patterns-shares-math-s4" en="Share Pie Becomes a VALUE OBJECT: Cascade of Insights" vi="Share Pie thành VALUE OBJECT: thác nước nhận định" />

<Parallel>
<template #en>

Often, the hands-on experience of implementing a new design will trigger a new insight into the model itself. In this case, the tight coupling of the Loan and Share Pie seems to be obscuring the relationship of the Share Pie and the Shares. What would happen if we made Share Pie a VALUE OBJECT?

</template>
<template #vi>

Thường thì trải nghiệm thực tay khi cài đặt một thiết kế mới sẽ châm ngòi hiểu biết mới về chính model. Ở đây, sự ghép chặt giữa Loan và Share Pie có vẻ đang che khuất quan hệ giữa Share Pie và các Share. Điều gì sẽ xảy ra nếu ta biến Share Pie thành một VALUE OBJECT?

</template>
</Parallel>

<Parallel>
<template #en>

This would mean that increase(Map) and decrease(Map) would not be allowed, because the Share Pie would have to be immutable. To change the Share Pie's value, the whole Pie would have to be replaced. So you could have operations such as addShares(Map) that would return a whole new, larger Share Pie.

</template>
<template #vi>

Điều đó nghĩa là increase(Map) và decrease(Map) sẽ không còn được phép, vì Share Pie phải bất biến. Để đổi giá trị của Share Pie, cả Pie phải được thay thế. Vậy ta có thể có các thao tác như addShares(Map) trả về một Share Pie mới, lớn hơn.

</template>
</Parallel>

<Parallel>
<template #en>

Let's go all the way to CLOSURE OF OPERATIONS. Instead of "increasing" a Share Pie or adding Shares to it, just add two Share Pies together: the result is the new, larger Share Pie.

</template>
<template #vi>

Hãy đi đến cùng với CLOSURE OF OPERATIONS. Thay vì "tăng" một Share Pie hay thêm Share vào nó, cứ cộng hai Share Pie với nhau: kết quả là Share Pie mới, lớn hơn.

</template>
</Parallel>

<Parallel>
<template #en>

We can partially close the prorate() operation over Share Pie just by changing the return type. Renaming it to prorated() emphasizes its lack of side effects. "Shares Math" starts to take shape, initially with four operations.

</template>
<template #vi>

Ta có thể đóng một phần phép toán prorate() trên Share Pie chỉ bằng cách đổi kiểu trả về. Đổi tên nó thành prorated() nhấn mạnh việc nó không có side effect. "Shares Math" bắt đầu thành hình, khởi đầu với bốn phép toán.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch10/misc-054.png" alt="illustration" />

<Parallel>
<template #en>

We can make some well-defined ASSERTIONS about our new VALUE OBJECTS, the Share Pies. Each method means something.

</template>
<template #vi>

Ta có thể đưa một số ASSERTION được định nghĩa rõ về các VALUE OBJECT mới — các Share Pie. Mỗi method đều có nghĩa của nó.

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
public class SharePie {
    private Map shares = new HashMap();
    //Accessors and other straightforward methods are omitted
    public double getAmount() {
        double total = 0.0;
        Iterator it = shares.keySet().iterator();
        while(it.hasNext()) {
            Share loanShare = getShare(it.next());
            total = total + loanShare.getAmount();
        }

    return total;
}

public SharePie minus(SharePie otherShares) {
    SharePie result = new SharePie();
    Set owners = new HashSet();
    owners.addAll(getOwners());
    owners.addAll(otherShares.getOwners());
    Iterator it = owners.iterator();
    while(it.hasNext()) {
        Object owner = it.next();
        double resultShareAmount = getShareAmount(owner) - otherShares.getShareAmount(owner);
        result.add(owner, resultShareAmount);
    }

return result;
}

public SharePie plus(SharePie otherShares) {
    //Similar to implementation of minus() }

public SharePie prorated(double amountToProrate) {
    SharePie proration = new SharePie();
    double basis = getAmount();
    Iterator it = shares.keySet().iterator();
    while(it.hasNext()) {
        Object owner = it.next();
        Share share = getShare(owner);
```

<Parallel>
<template #en>

The whole is equal to the sum of its parts.

</template>
<template #vi>

Tổng bằng tổng các phần của nó.

</template>
</Parallel>

<Parallel>
<template #en>

The difference between two Pies is the difference between each owner's share.

</template>
<template #vi>

Hiệu của hai Pie là hiệu của phần của từng owner.

</template>
</Parallel>

<Parallel>
<template #en>

The combination of two Pies is the combination of each owner's share.

</template>
<template #vi>

Tổ hợp của hai Pie là tổ hợp phần của từng owner.

</template>
</Parallel>

<Parallel>
<template #en>

An amount can be divided proportionately among all shareholders.

</template>
<template #vi>

Một số tiền có thể được chia tỉ lệ among mọi cổ đông.

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
double proratedShareAmount = share.getAmount() / basis * amountToProrate;
proration.add(owner, proratedShareAmount);
}

return proration;
}
}
```

<BiHeading anchor="integrating-the-patterns-shares-math-s5" en="The Suppleness of the New Design" vi="Tính mềm dẻo của thiết kế mới" />

<Parallel>
<template #en>

At this point, the methods in the all-important Loan class could be as simple as this:

</template>
<template #vi>

Đến đây, các method trong class tối quan trọng Loan có thể đơn giản như thế này:

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
public class Loan {
    private SharePie shares;
    //Accessors, constructors, and straightforward methods //are omitted
    public SharePie calculatePrincipalPaymentDistribution( double paymentAmount) {
        return shares.prorated(paymentAmount);
    }

public void applyPrincipalPayment(SharePie paymentShares) {
    setShares(shares.minus(paymentShares));
}
```

<Parallel>
<template #en>

Each of these short methods states its meaning. Applying a principal payment means that you subtract the payment from the loan, share by share. Distributing a principal payment is done by dividing the amount pro rata among the shareholders. The design of the Share Pie has allowed us to use a declarative style in the Loan code, producing code that begins to read like a conceptual definition of the business transaction, rather than a calculation.

</template>
<template #vi>

Từng method ngắn trong số đó phát biểu đúng nghĩa của nó. Áp một khoản trả gốc nghĩa là trừ khoản trả khỏi khoản vay, từng share một. Phân phối một khoản trả gốc được thực hiện bằng cách chia số tiền pro rata giữa các cổ đông. Thiết kế của Share Pie cho phép ta dùng phong cách khai báo trong code của Loan, tạo ra code bắt đầu đọc như một định nghĩa khái niệm của giao dịch nghiệp vụ, thay vì một phép tính.

</template>
</Parallel>

<Parallel>
<template #en>

Other transaction types (too complicated to list before) can be declared easily now. For example, loan drawdowns are divided among lenders based on their shares of the Facility. The new drawdown is added to the outstanding Loan. In our new domain language:

</template>
<template #vi>

Các loại giao dịch khác (trước đây quá rắc rối để liệt kê) giờ có thể khai báo dễ dàng. Chẳng hạn, các khoản rút vốn vay được chia giữa các bên cho vay theo phần của họ trong Facility. Khoản rút mới được cộng vào khoản Loan còn outstanding. Bằng ngôn ngữ domain mới của ta:

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
public class Facility {
    private SharePie shares;
```

<CodeCaption en="Code" vi="Mã lệnh" />

```
. . .
```

<CodeCaption en="Code" vi="Mã lệnh" />

```
public SharePie calculateDrawdownDefaultDistribution( double drawdownAmount) {
    return shares.prorated(drawdownAmount);
}
}

public class Loan {
    . . . public void applyDrawdown(SharePie drawdownShares) {
        setShares(shares.plus(drawdownShares));
    }
}
```

<Parallel>
<template #en>

To see the deviation of each lender from its agreed contribution, take the theoretical distribution of the outstanding Loan amount and subtract it from the Loan's actual shares:

</template>
<template #vi>

Để thấy độ lệch của từng bên cho vay so với phần đóng góp đã thỏa thuận, hãy lấy phân phối lý thuyết của số tiền Loan còn outstanding rồi trừ khỏi các share thực tế của Loan:

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
SharePie originalAgreement = aFacility.getShares().prorated(aLoan.getAmount());
SharePie actual = aLoan.getShares();
SharePie deviation = actual.minus(originalAgreement);
```

<Parallel>
<template #en>

Certain characteristics of the Share Pie design make for this easy recombination and communication in the code.

</template>
<template #vi>

Một số đặc tính của thiết kế Share Pie tạo nên khả năng tổ hợp lại và trao đổi dễ dàng này trong code.

</template>
</Parallel>

<Parallel>
<template #en>

- Complex logic is encapsulated in specialized VALUE OBJECTS with SIDE-EFFECT-FREE FUNCTIONS. Most complex logic has been encapsulated in these immutable objects. Because Share Pies are VALUE OBJECTS, the math operations can create new instances, which we can use freely to replace outdated instances.

</template>
<template #vi>

- Logic phức tạp được đóng gói trong các VALUE OBJECT chuyên biệt cùng SIDE-EFFECT-FREE FUNCTION. Phần lớn logic phức tạp đã được đóng gói trong các object bất biến này. Vì Share Pie là VALUE OBJECT, các phép toán số học có thể tạo instance mới, để ta dùng tự do thay cho instance lỗi thời.

</template>
</Parallel>

<Parallel>
<template #en>

None of the Share Pie methods causes any change to any existing object. This allows us to use plus(), minus(), and prorated() freely in intermediate calculations, combining them, expecting them to do what their names suggest, and nothing more. It also allows us to build analytical features based on the same methods. (Before, they could be called only when an actual distribution was made, because the data would change after each call.)

</template>
<template #vi>

Không method nào của Share Pie gây thay đổi cho bất kỳ object sẵn có nào. Điều đó cho phép ta dùng plus(), minus(), prorated() tự do trong các phép tính trung gian, tổ hợp chúng, kỳ vọng chúng làm đúng như cái tên gợi — và không hơn. Nó còn cho phép dựng các tính năng phân tích dựa trên chính các method ấy. (Trước đây chúng chỉ có thể được gọi khi một phân phối thực sự diễn ra, vì dữ liệu sẽ thay đổi sau mỗi lần gọi.)

</template>
</Parallel>

<Parallel>
<template #en>

- State-modifying operations are simple and characterized with ASSERTIONS. The high-level abstractions of Shares Math allow invariants of transactions to be written concisely in a declarative

</template>
<template #vi>

- Các thao tác sửa trạng thái đơn giản và được đặc trưng bằng ASSERTION. Các trừu tượng cấp cao của Shares Math cho phép viết gọn các invariant của giao dịch theo một phong cách khai

</template>
</Parallel>

<Parallel>
<template #en>

style. For example, the deviation is the actual pie minus the Loan amount prorated based on the Facility's Share Pie.

</template>
<template #vi>

báo. Chẳng hạn, độ lệch bằng pie thực tế trừ đi số tiền Loan được chia tỉ lệ theo Share Pie của Facility.

</template>
</Parallel>

<Parallel>
<template #en>

- Model concepts are decoupled; operations entangle a minimum of other types. Some methods on Share Pie exhibit CLOSURE OF OPERATIONS (the methods to add or subtract are closed under Share Pies). Others take simple amounts as arguments or return values; they are not closed, but they add little to the conceptual load. The Share Pie interacts closely with only one other class, Share. As a result, the Share Pie is self-contained, easily understood, easily tested, and easily combined to form declarative transactions. These properties were inherited from the math formalism.
- Familiar formalism makes the protocol easy to grasp. A wholly original protocol for manipulating shares could have been devised based on financial terminology. In principle, it could have been made supple. But it would have had two disadvantages. First, it would have to be invented, a difficult and uncertain task. Second, it would have to be learned by each person who dealt with it. People who see Shares Math recognize a system they already know, and because the design has been kept carefully consistent with the rules of arithmetic, those people are not misled.

</template>
<template #vi>

- Khái niệm model được tách rời; các thao tác lôi kéo tối thiểu các kiểu khác. Vài method trên Share Pie thể hiện CLOSURE OF OPERATIONS (các method cộng hay trừ đóng dưới các Share Pie). Những method khác nhận số tiền đơn giản làm tham số hoặc giá trị trả về; chúng không đóng, nhưng góp rất ít vào tải khái niệm. Share Pie tương tác chặt với đúng một class khác là Share. Kết quả là Share Pie tự chứa, dễ hiểu, dễ kiểm thử, và dễ tổ hợp thành các giao dịch khai báo. Những tính chất này được thừa hưởng từ hình thức toán học.
- Hình thức quen thuộc làm giao thức dễ nắm. Một giao thức hoàn toàn nguyên gốc để thao túng shares lẽ ra có thể được nghĩ ra dựa trên thuật ngữ tài chính. Về nguyên tắc, nó vẫn có thể được làm mềm dẻo. Nhưng nó sẽ có hai bất lợi. Thứ nhất, nó phải được phát minh — một công việc khó và bất định. Thứ hai, mỗi người chạm tới nó đều phải học nó. Người nhìn thấy Shares Math nhận ra một hệ thống họ đã biết, và vì thiết kế được giữ nhất quán cẩn thận với các quy tắc số học, những người ấy không bị dẫn lệch.

</template>
</Parallel>

<Parallel>
<template #en>

Pulling out the part of the problem that corresponded to the formalism of math, we arrived at a supple design for Shares that further distills the core Loan and Facility methods. (See Chapter 15 for discussion of the CORE DOMAIN.)

</template>
<template #vi>

Bằng cách kéo ra phần bài toán tương ứng với hình thức toán học, ta tới được một thiết kế mềm dẻo cho Shares, tiếp tục chưng cất các method lõi của Loan và Facility. (Xem Chương 15 để bàn về CORE DOMAIN.)

</template>
</Parallel>

<Parallel>
<template #en>

Supple design has a profound effect on the ability of software to cope with change and complexity. As the examples in this chapter have shown, it often hinges on quite detailed modeling and design decisions. The impact can go beyond a specific modeling and design problem. Chapter 15 will discuss the strategic value of supple design as one of several tools for distilling a domain model to make large and complex projects more tractable.

</template>
<template #vi>

Thiết kế mềm dẻo tác động sâu tới khả năng của phần mềm trong việc đối phó với thay đổi và độ phức tạp. Như các ví dụ trong chương này cho thấy, nó thường bám vào những quyết định mô hình hóa và thiết kế khá chi tiết. Tác động có thể vượt ra ngoài một bài toán mô hình hóa và thiết kế cụ thể. Chương 15 sẽ bàn về giá trị chiến lược của thiết kế mềm dẻo như một trong vài công cụ để chưng cất một domain model, làm các dự án lớn và phức tạp dễ kiềm tỏa hơn.

</template>
</Parallel>

